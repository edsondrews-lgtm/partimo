"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CadastroEquipe, type Prova } from "@/components/inscricao/CadastroEquipe";

/**
 * Modelo único de página de grupo/evento.
 * Cada grupo só muda os dados (textos, fotos, cor), o layout é o mesmo.
 * Fotos ficam em /public/grupos/<slug>/.
 */
export type DadosGrupo = {
  slug: string;
  nome: string;
  /** sigla para o selo do cabeçalho, ex.: "TCP" */
  sigla: string;
  /** cor de destaque (uma só) */
  cor: string;
  instagram: string;
  /** linha acima do título, ex.: "24 de janeiro de 2027 — Cunha Porã, SC" */
  chamada: string;
  titulo: string;
  subtitulo: string;
  /** foto principal (capa) */
  capa?: string;
  /** texto de apresentação, 1 ou 2 parágrafos curtos */
  sobre: string[];
  fatos: { rotulo: string; valor: string }[];
  fotos: { src: string; legenda?: string }[];
  provas: Prova[];
  valorEquipe: number;
  perguntas: { p: string; r: string }[];
};

const moeda = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function Selo({ sigla, cor, className = "h-12 w-12" }: { sigla: string; cor: string; className?: string }) {
  return (
    <span
      className={`flex items-center justify-center rounded-full text-[11px] font-bold tracking-wider text-white ${className}`}
      style={{ background: cor }}
      aria-hidden="true"
    >
      {sigla}
    </span>
  );
}

export function PaginaGrupo({ dados }: { dados: DadosGrupo }) {
  const [modo, setModo] = useState<"info" | "cadastro">("info");
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [modo]);

  if (modo === "cadastro") {
    const Logo = ({ className }: { className?: string }) => (
      <Selo sigla={dados.sigla} cor={dados.cor} className={className} />
    );
    return (
      <CadastroEquipe
        grupo={{ nome: dados.nome, cidade: dados.fatos.find((f) => f.rotulo === "Local")?.valor ?? "" }}
        provas={dados.provas}
        Logo={Logo}
        corCabecalho="bg-neutral-950"
        valorEquipe={dados.valorEquipe}
        onVoltar={() => setModo("info")}
      />
    );
  }

  const inscrever = () => setModo("cadastro");

  return (
    <div className="min-h-screen bg-white pb-20 text-neutral-900 lg:pb-0">
      {/* Barra superior */}
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <span className="text-sm font-semibold tracking-wide text-white uppercase">{dados.nome}</span>
          <button
            onClick={inscrever}
            className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 sm:block"
          >
            Inscrever equipe
          </button>
        </div>
      </header>

      {/* Capa com foto */}
      <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-neutral-900 text-white lg:min-h-[88svh]">
        {dados.capa && (
          <Image src={dados.capa} alt="" fill priority sizes="100vw" className="object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-10 sm:px-8 sm:pb-16">
          <p className="text-sm font-medium tracking-wide text-white/80">{dados.chamada}</p>
          <h1 className="mt-3 max-w-4xl font-display text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
            {dados.titulo}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/85 sm:text-xl">{dados.subtitulo}</p>
          <button
            onClick={inscrever}
            className="mt-8 rounded-full px-7 py-4 text-base font-semibold text-white"
            style={{ background: dados.cor }}
          >
            Inscrever minha equipe
          </button>
        </div>
      </section>

      {/* Sobre + fatos */}
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:py-24">
        <div className="space-y-5 text-xl leading-relaxed text-neutral-700 sm:text-2xl">
          {dados.sobre.map((p, i) => (
            <p key={i} className={i === 0 ? "text-neutral-900" : ""}>
              {p}
            </p>
          ))}
        </div>
        <dl className="divide-y divide-neutral-200 border-y border-neutral-200 self-start">
          {dados.fatos.map((f) => (
            <div key={f.rotulo} className="flex items-baseline justify-between gap-6 py-4">
              <dt className="text-sm text-neutral-500">{f.rotulo}</dt>
              <dd className="text-right font-semibold">{f.valor}</dd>
            </div>
          ))}
          <div className="flex items-baseline justify-between gap-6 py-4">
            <dt className="text-sm text-neutral-500">Inscrição</dt>
            <dd className="text-right font-semibold">{moeda(dados.valorEquipe)} por equipe</dd>
          </div>
        </dl>
      </section>

      {/* Fotos */}
      {dados.fotos.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
            {dados.fotos.map((f, i) => (
              <figure
                key={f.src}
                className={`relative overflow-hidden rounded-xl bg-neutral-100 ${
                  i === 0 ? "col-span-2 aspect-[16/10] lg:row-span-2 lg:aspect-auto" : "aspect-square"
                }`}
              >
                <Image
                  src={f.src}
                  alt={f.legenda ?? ""}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover"
                />
              </figure>
            ))}
          </div>
          <p className="mt-3 text-sm text-neutral-500">
            Fotos:{" "}
            <a href={`https://www.instagram.com/${dados.instagram}/`} className="underline" target="_blank" rel="noopener noreferrer">
              @{dados.instagram}
            </a>
          </p>
        </section>
      )}

      {/* Provas (quando há mais de uma) */}
      {dados.provas.length > 1 && (
        <section className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 lg:pt-24">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">Provas</h2>
          <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
            {dados.provas.map((p) => (
              <div key={p.id} className="flex flex-wrap items-center justify-between gap-4 py-6">
                <div>
                  <p className="font-display text-2xl font-bold sm:text-3xl">{p.nome}</p>
                  <p className="mt-1 text-neutral-500">
                    {p.data} · {p.distancia} · {p.local}
                  </p>
                </div>
                <button onClick={inscrever} className="text-base font-semibold underline underline-offset-4">
                  Inscrever equipe
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Como se inscrever */}
      <section className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 lg:pt-24">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">Como se inscrever</h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-3">
          {[
            [
              "O responsável inscreve a equipe",
              `Preenche os próprios dados e só nome e e-mail de cada integrante. Paga ${moeda(dados.valorEquipe)} uma vez.`,
            ],
            ["Cada integrante recebe um e-mail", "Com um link e um código de 6 números para completar a inscrição."],
            [
              "Completa os dados e assina",
              "CPF, nascimento e sexo, e assina o termo com o dedo. Menor de idade: assina o pai ou a mãe.",
            ],
          ].map(([t, d], i) => (
            <li key={t} className="border-t-2 pt-5" style={{ borderColor: dados.cor }}>
              <span className="text-sm font-semibold" style={{ color: dados.cor }}>
                0{i + 1}
              </span>
              <p className="mt-2 text-xl font-semibold">{t}</p>
              <p className="mt-2 leading-relaxed text-neutral-600">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Perguntas */}
      <section className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 lg:pt-24">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">Perguntas</h2>
        <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
          {dados.perguntas.map((f) => (
            <details key={f.p} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.p}
                <span className="text-2xl leading-none text-neutral-400 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">{f.r}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Fecho */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <p className="max-w-3xl font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-6xl">
          Junte a sua equipe.
        </p>
        <button
          onClick={inscrever}
          className="mt-8 rounded-full px-7 py-4 font-semibold text-white"
          style={{ background: dados.cor }}
        >
          Inscrever minha equipe
        </button>
      </section>

      <footer className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-neutral-500 sm:px-8">
          <a href={`https://www.instagram.com/${dados.instagram}/`} target="_blank" rel="noopener noreferrer">
            @{dados.instagram}
          </a>
          <Link href="/">Inscrições pela Partimo</Link>
        </div>
      </footer>

      {/* Barra fixa no celular */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white/95 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3 px-5 py-3">
          <div>
            <p className="text-xs text-neutral-500">Por equipe</p>
            <p className="font-semibold">{moeda(dados.valorEquipe)}</p>
          </div>
          <button
            onClick={inscrever}
            className="rounded-full px-6 py-3 font-semibold text-white"
            style={{ background: dados.cor }}
          >
            Inscrever equipe
          </button>
        </div>
      </div>
    </div>
  );
}
