-- Cronometragem por câmera. Cole tudo no SQL Editor do Supabase e clique em Run.
-- Pode rodar mais de uma vez sem perder dados.
--
-- Segurança: ninguém lê nem grava nas tabelas diretamente. Tudo passa pelas funções abaixo:
--   * painel: precisa de login e só enxerga a própria cronometragem;
--   * celular da câmera: entra com o código que vem no QR e só pode gravar leituras e a própria situação.

create table if not exists public.crono_provas (
  id uuid primary key default gen_random_uuid(),
  dono uuid not null unique references auth.users (id) on delete cascade,
  codigo text not null unique default replace(gen_random_uuid()::text, '-', ''),
  criada timestamptz not null default now()
);

create table if not exists public.crono_docs (
  prova uuid not null references public.crono_provas (id) on delete cascade,
  caminho text not null check (length(caminho) <= 200),
  colecao text not null,
  dados jsonb not null check (jsonb_typeof(dados) = 'object'),
  atualizado timestamptz not null default now(),
  primary key (prova, caminho)
);
create index if not exists crono_docs_busca on public.crono_docs (prova, colecao, atualizado);

alter table public.crono_provas enable row level security;
alter table public.crono_docs enable row level security;
revoke all on public.crono_provas, public.crono_docs from anon, authenticated;

-- Painel: devolve o código da cronometragem de quem está logado (cria na primeira vez).
create or replace function public.crono_minha()
returns text language plpgsql volatile security definer set search_path = '' as $$
declare v text;
begin
  if auth.uid() is null then raise exception 'entre na sua conta' using errcode = '42501'; end if;
  insert into public.crono_provas (dono) values (auth.uid()) on conflict (dono) do nothing;
  select codigo into v from public.crono_provas where dono = auth.uid();
  return v;
end $$;

-- Painel: troca o código. Os QRs antigos param de funcionar na hora.
create or replace function public.crono_trocar_codigo()
returns text language plpgsql volatile security definer set search_path = '' as $$
declare v text;
begin
  update public.crono_provas set codigo = replace(gen_random_uuid()::text, '-', '')
   where dono = auth.uid() returning codigo into v;
  if v is null then raise exception 'sem acesso' using errcode = '42501'; end if;
  return v;
end $$;

-- Lê uma coleção (só o que mudou desde p_desde).
create or replace function public.crono_ler(p_codigo text, p_colecao text, p_desde timestamptz default null)
returns table (caminho text, dados jsonb, atualizado timestamptz)
language plpgsql stable security definer set search_path = '' as $$
declare v uuid;
begin
  select id into v from public.crono_provas where codigo = p_codigo;
  if v is null then raise exception 'código inválido' using errcode = '42501'; end if;
  return query select d.caminho, d.dados, d.atualizado from public.crono_docs d
    where d.prova = v and d.colecao = p_colecao and (p_desde is null or d.atualizado > p_desde)
    order by d.caminho limit 5000;
end $$;

-- Grava um documento. p_juntar = true altera só os campos enviados.
create or replace function public.crono_gravar(p_codigo text, p_caminho text, p_dados jsonb, p_juntar boolean default false)
returns void language plpgsql volatile security definer set search_path = '' as $$
declare v public.crono_provas; eh_dono boolean;
begin
  select * into v from public.crono_provas where codigo = p_codigo;
  if v.id is null then raise exception 'código inválido' using errcode = '42501'; end if;
  eh_dono := v.dono is not distinct from auth.uid();
  if p_caminho !~ '^[a-z]+/[a-z0-9-]{1,40}(/[a-z]+/[a-z0-9-]{1,40})?$' or jsonb_typeof(p_dados) is distinct from 'object' then
    raise exception 'dados inválidos' using errcode = '22023';
  end if;
  if not eh_dono and (p_juntar or length(p_dados::text) > 1000 or p_caminho !~
      '^(corridas/[a-z0-9]{1,20}/leituras/[0-9]{1,4}-[a-z0-9]{1,12}|cameras/[a-z0-9]{1,12}|relogio/[a-z0-9]{1,12})$') then
    raise exception 'este celular não pode gravar isso' using errcode = '42501';
  end if;
  if length(p_dados::text) > 100000 then raise exception 'dados grandes demais' using errcode = '22023'; end if;

  if p_juntar then
    update public.crono_docs d set atualizado = clock_timestamp(),
      dados = d.dados || p_dados || case when p_dados ? 'nomes'
        then jsonb_build_object('nomes', coalesce(d.dados -> 'nomes', '{}'::jsonb) || (p_dados -> 'nomes')) else '{}'::jsonb end
      where d.prova = v.id and d.caminho = p_caminho;
    if not found then raise exception 'documento não existe' using errcode = '22023'; end if;
    return;
  end if;

  if not exists (select 1 from public.crono_docs d where d.prova = v.id and d.caminho = p_caminho)
     and (select count(*) from public.crono_docs d where d.prova = v.id) >= 50000 then
    raise exception 'limite de registros atingido' using errcode = '54000';
  end if;
  insert into public.crono_docs (prova, caminho, colecao, dados, atualizado)
    values (v.id, p_caminho, regexp_replace(p_caminho, '/[^/]+$', ''), p_dados, clock_timestamp())
    on conflict (prova, caminho) do update set dados = excluded.dados, atualizado = excluded.atualizado;
end $$;

revoke all on function public.crono_minha(), public.crono_trocar_codigo(),
  public.crono_ler(text, text, timestamptz), public.crono_gravar(text, text, jsonb, boolean) from public;
grant execute on function public.crono_minha(), public.crono_trocar_codigo() to authenticated;
revoke execute on function public.crono_minha(), public.crono_trocar_codigo() from anon;
grant execute on function public.crono_ler(text, text, timestamptz), public.crono_gravar(text, text, jsonb, boolean) to anon, authenticated;
