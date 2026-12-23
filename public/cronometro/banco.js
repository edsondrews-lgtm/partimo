// Liga a cronometragem ao Supabase do Partimo.
// Oferece ao index.html a mesma interface que ele usa: claude.use('db' | 'room' | 'downloads').
{
  const cfg = window.PARTIMO_BANCO || {}, base = location.origin + '/app/cronometro#camera';
  const guardar = v => { try { if (v === undefined) return localStorage.getItem('crono-codigo'); localStorage.setItem('crono-codigo', v); } catch { return null; } };
  // O código vem no fim do link do QR (#camera-central~codigo) e sai da barra de endereço em seguida.
  const doQr = () => { const m = /^#(camera(?:-[a-z]+)?)~([a-f0-9]{32})$/.exec(location.hash); if (!m) return null; history.replaceState(null, '', '#' + m[1]); guardar(m[2]); return m[2]; };
  const inicial = doQr();
  addEventListener('hashchange', () => { if (doQr()) location.reload(); });

  const sb = cfg.url && cfg.chave && window.supabase ? supabase.createClient(cfg.url, cfg.chave, { auth: { storageKey: 'partimo-crono' } }) : null;
  let codigo = null, canal = null, ligado = false, liberar;
  const acesso = new Promise(r => liberar = r);
  const $ = i => document.getElementById(i), noPainel = () => location.hash === '#painel';
  window.PARTIMO = { link: pos => base + (pos ? '-' + pos : '') + (codigo ? '~' + codigo : '') };

  const erro = e => ({ code: ['42501', '22023', '54000'].includes(e?.code) ? 'invalid_argument' : 'unavailable', message: e?.message || String(e) });
  // Sem banco configurado: modo de teste, tudo guardado neste navegador.
  const demo = {
    crono_ler: ({ p_colecao, p_desde }) => Object.keys(localStorage).filter(k => k.startsWith('demo:' + p_colecao + '/')).map(k => ({ caminho: k.slice(5), ...JSON.parse(localStorage.getItem(k)) }))
      .filter(l => pai(l.caminho) === p_colecao && (!p_desde || Date.parse(l.atualizado) > Date.parse(p_desde))),
    crono_gravar: ({ p_caminho: p, p_dados: d, p_juntar }) => {
      const v = JSON.parse(localStorage.getItem('demo:' + p) || 'null')?.dados;
      if (p_juntar) d = { ...v, ...d, ...(d.nomes ? { nomes: { ...v?.nomes, ...d.nomes } } : {}) };
      localStorage.setItem('demo:' + p, JSON.stringify({ dados: d, atualizado: new Date().toISOString() }));
    }
  };
  const rpc = async (nome, args) => {
    if (!sb) return demo[nome](args);
     const { data, error } = await sb.rpc(nome, args); if (error) throw erro(error); return data; };

  // ---------- coleções: cópia local, atualizada só com o que mudou ----------
  const cols = new Map();
  function colecao(nome) {
    let c = cols.get(nome); if (c) return c;
    c = { docs: new Map(), ouvintes: new Set(), pronta: false, ate: null, lendo: null, denovo: false, falhou: null };
    c.ler = async () => {
      if (c.lendo) { c.denovo = true; return c.lendo; }
      c.lendo = (async () => {
        do {
          c.denovo = false;
          // volta 3 s para não perder gravação que terminou fora de ordem
          const linhas = await rpc('crono_ler', { p_codigo: codigo, p_colecao: nome, p_desde: c.ate && new Date(Date.parse(c.ate) - 3000).toISOString() });
          let mudou = !c.pronta; c.pronta = true;
          for (const l of linhas) {
            if (!c.ate || Date.parse(l.atualizado) > Date.parse(c.ate)) c.ate = l.atualizado;
            const txt = JSON.stringify(l.dados), v = c.docs.get(l.caminho);
            if (v?.txt !== txt) { c.docs.set(l.caminho, { txt, dados: l.dados }); mudou = true; }
          }
          if (mudou) c.ouvintes.forEach(f => f());
        } while (c.denovo);
      })().catch(e => { if (e.code === 'invalid_argument') c.ouvintes.forEach(f => f.erro?.(e)); }).finally(() => c.lendo = null);
      return c.lendo;
    };
    cols.set(nome, c); return c;
  }
  const foto = (p, v) => ({ id: p.split('/').pop(), exists: !!v, data: () => v?.dados, metadata: { fromCache: false } });
  const pai = p => p.split('/').slice(0, -1).join('/');
  const avisar = nome => { if (ligado) canal.send({ type: 'broadcast', event: 'mudou', payload: { c: nome } }).catch(() => {}); };
  async function gravar(p, dados, juntar) {
    await rpc('crono_gravar', { p_codigo: codigo, p_caminho: p, p_dados: dados, p_juntar: juntar });
    avisar(pai(p)); if (cols.has(pai(p))) colecao(pai(p)).ler();
  }
  function ouvir(nome, f, aoErrar) {
    const c = colecao(nome); f.erro = aoErrar; c.ouvintes.add(f); if (c.pronta) queueMicrotask(f); else c.ler();
    return () => { c.ouvintes.delete(f); if (!c.ouvintes.size) cols.delete(nome); };
  }
  const db = {
    doc: p => ({
      set: d => gravar(p, d, false), update: d => gravar(p, d, true),
      onSnapshot(f, aoErrar) { let ant; return ouvir(pai(p), () => { const v = colecao(pai(p)).docs.get(p); if (ant === (v?.txt ?? null)) return; ant = v?.txt ?? null; f(foto(p, v)); }, aoErrar); }
    }),
    collection: nome => ({
      onSnapshot(f, aoErrar) {
        const ant = new Map();
        return ouvir(nome, () => {
          const mud = [], docs = [...colecao(nome).docs].map(([p, v]) => { const s = foto(p, v); if (ant.get(p) !== v.txt) { mud.push({ type: ant.has(p) ? 'modified' : 'added', doc: s }); ant.set(p, v.txt); } return s; });
          f({ docs, docChanges: () => mud, metadata: { fromCache: false } });
        }, aoErrar);
      }
    })
  };

  // ---------- canal ao vivo ----------
  const topicos = new Map();
  const sala = {
    connected: () => ligado,
    on: (t, f) => { topicos.set(t, [...(topicos.get(t) || []), f]); },
    emit: (t, d) => canal.send({ type: 'broadcast', event: 'sala', payload: { t, d } })
  };
  function abrirCanal() {
    if (sb) canal = sb.channel('crono-' + codigo, { config: { broadcast: { self: false } } });
    else {                                             // entre abas e janelas do mesmo navegador
      const bc = new BroadcastChannel('partimo-crono'), fs = {}; bc.onmessage = e => fs[e.data.event]?.(e.data);
      canal = { on: (_, { event }, f) => { fs[event] = f; }, subscribe: f => f('SUBSCRIBED'), send: async m => bc.postMessage(m) };
    }
    // "mudou" é só um aviso: o conteúdo sempre é relido do banco
    canal.on('broadcast', { event: 'mudou' }, m => { const c = cols.get(m.payload?.c); if (c) c.ler(); });
    canal.on('broadcast', { event: 'sala' }, m => (topicos.get(m.payload?.t) || []).forEach(f => f({ data: m.payload.d, sameTab: false })));
    canal.subscribe(s => { ligado = s === 'SUBSCRIBED'; if (ligado) cols.forEach(c => c.ler()); });
    let volta = 0; setInterval(() => { if (!document.hidden && (++volta % 2 === 0 || !ligado)) cols.forEach(c => c.ler()); }, 4000);
  }

  const baixar = { save: async ({ filename, data }) => { const a = document.createElement('a'); a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data])); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return { status: 'saved' }; } };
  window.claude = { use: async n => n === 'downloads' ? baixar : (await acesso, n === 'db' ? db : n === 'room' ? sala : null) };

  // ---------- entrada ----------
  function pedirLogin() {
    const d = $('entrar'); if (d.open) return;
    d.oncancel = e => e.preventDefault(); d.showModal();
    $('fEntrar').onsubmit = async e => {
      e.preventDefault(); $('eMsg').textContent = 'Entrando…';
      const { error } = await sb.auth.signInWithPassword({ email: $('eMail').value.trim(), password: $('eSenha').value });
      if (error) { $('eMsg').textContent = error.status === 400 ? 'E-mail ou senha não conferem.' : 'Não consegui entrar: ' + error.message; return; }
      $('eSenha').value = ''; location.reload();
    };
  }
  addEventListener('DOMContentLoaded', async () => {
    if (!sb) { document.body.classList.add('demo'); $('semBanco').hidden = false; abrirCanal(); liberar(); return; }
    const { data: { session } } = await sb.auth.getSession();
    const painel = () => { if (noPainel() && !session) pedirLogin(); else if ($('entrar').open) $('entrar').close(); };
    addEventListener('hashchange', painel); painel();
    try { codigo = inicial || (session ? await rpc('crono_minha') : guardar()); }
    catch (e) { $('pNome').textContent = 'Sem conexão com os dados'; $('pEstado').textContent = e.message; return; }
    if (session) { $('bSair').hidden = false; $('bSair').onclick = async () => { await sb.auth.signOut(); location.reload(); }; }
    $('bTrocar').hidden = !session;
    $('bTrocar').onclick = async () => { if ($('bTrocar').dataset.ok !== '1') { $('bTrocar').dataset.ok = '1'; $('bTrocar').textContent = 'Os celulares vão precisar ler o QR de novo. Confirmar'; return; } await rpc('crono_trocar_codigo'); location.reload(); };
    if (!codigo) { $('cNome').textContent = 'Este celular não está conectado'; $('aviso').textContent = 'Leia o QR em Conectar celular, no painel da corrida.'; return; }
    if (noPainel() && !session) return;
    abrirCanal(); liberar();
  });
}
