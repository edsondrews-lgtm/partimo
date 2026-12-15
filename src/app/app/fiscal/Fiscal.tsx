"use client";

import { Anton } from "next/font/google";
import Link from "next/link";
import {
  Check,
  ChevronLeft,
  CloudOff,
  CloudUpload,
  History,
  Minus,
  Plus,
  QrCode,
  RotateCcw,
  Sparkles,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import QRCode from "qrcode";
import { EQUIPES, EVENTO, PROVAS, TEMPOS } from "@/lib/demo/circuito";
import { IconeProva } from "../resultados/IconesProvas";
import {
  PENALIDADE_ERRO,
  agoraMs,
  definirOnline,
  estadoEquipe,
  horaCurta,
  lerRegistros,
  novoId,
  salvarRegistros,
  salvarSessao,
  useOnline,
  useRegistros,
  useSessao,
  type Registro,
  type TipoRegistro,
} from "./registros";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const COR = "#FA690F";
const T = "font-[family-name:var(--font-anton)] uppercase tracking-wide";
const PIN_DEMO = "2027";
/** prova com penalidade por erro (Tiro ao Alvo) */
const PROVA_COM_ERROS = 3;

const NOMES_TIPO: Record<TipoRegistro, string> = { largada: "Largada", chegada: "Chegada", erros: "Erros no alvo" };

function useAgora(ativo = true) {
  const [agora, setAgora] = useState(() => agoraMs());
  useEffect(() => {
    if (!ativo) return;
    const t = setInterval(() => setAgora(agoraMs()), 1000);
    return () => clearInterval(t);
  }, [ativo]);
  return agora;
}

function cronometro(seg: number) {
  const s = Math.max(0, Math.floor(seg));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${m}:${r}`;
}

const numero = (e: number) => String(e + 1).padStart(2, "0");

/* ================================================================== */

export function Fiscal() {
  const sessao = useSessao();

  return (
    <div className={`${anton.variable} min-h-screen bg-[#0a0a0a] text-[#F5F3EE]`}>
      {sessao === undefined ? (
        <div className="flex min-h-screen items-center justify-center text-white/50">Carregando…</div>
      ) : sessao === null ? (
        <Entrar />
      ) : (
        <Posto fiscal={sessao.fiscal} p={sessao.posto} />
      )}
    </div>
  );
}

/* ---------------- 1. Entrar ---------------- */

function Entrar() {
  const [nome, setNome] = useState("");
  const [pin, setPin] = useState("");
  const [posto, setPosto] = useState<number | null>(null);
  const [erro, setErro] = useState("");

  function entrar() {
    if (!nome.trim()) return setErro("Escreva seu nome.");
    if (pin !== PIN_DEMO) return setErro(`PIN incorreto. Na demonstração o PIN é ${PIN_DEMO}.`);
    if (posto === null) return setErro("Escolha o seu posto.");
    salvarSessao({ fiscal: nome.trim(), posto });
  }

  return (
    <main className="mx-auto max-w-lg px-4 pt-8 pb-16">
      <p className="text-xs font-bold tracking-[0.3em] text-white/60 uppercase">Partimo · demonstração</p>
      <h1 className={`${T} mt-2 text-5xl leading-none`}>
        Painel do <span style={{ color: COR }}>fiscal</span>
      </h1>
      <p className="mt-3 text-white/70">
        {EVENTO.nome} {EVENTO.edicao}. Cada fiscal entra com o PIN que recebeu da organização e escolhe o posto em que está.
      </p>

      <div className="mt-8 space-y-4">
        <label className="block">
          <span className="text-sm font-semibold text-white/80">Seu nome</span>
          <input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex.: Taís"
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3.5 text-lg outline-none focus:border-[#FA690F]"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-white/80">PIN do fiscal</span>
          <input
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
            inputMode="numeric"
            placeholder="4 números"
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3.5 text-lg tracking-[0.5em] outline-none focus:border-[#FA690F]"
          />
          <span className="mt-1 block text-xs text-white/50">Na demonstração, use {PIN_DEMO}.</span>
        </label>
      </div>

      <p className="mt-8 mb-3 text-sm font-semibold text-white/80">Em qual posto você está?</p>
      <div className="grid grid-cols-2 gap-2">
        {PROVAS.map((prova, p) => {
          const sel = posto === p;
          return (
            <button
              key={prova.id}
              onClick={() => setPosto(p)}
              aria-pressed={sel}
              className="flex items-center gap-2.5 rounded-xl border p-3 text-left transition"
              style={{ borderColor: sel ? COR : "rgb(255 255 255 / 0.1)", background: sel ? `${COR}1f` : "#141414" }}
            >
              <span style={{ color: COR }}>
                <IconeProva id={prova.id} size={26} />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-bold text-white/50">PROVA {prova.id}</span>
                <span className="block truncate text-sm font-semibold">{prova.nome}</span>
              </span>
            </button>
          );
        })}
      </div>

      {erro && <p className="mt-4 rounded-xl bg-red-500/15 px-4 py-3 text-sm text-red-200">{erro}</p>}

      <button
        onClick={entrar}
        className="mt-6 w-full rounded-2xl py-4 text-lg font-bold text-black"
        style={{ background: COR }}
      >
        Entrar no posto
      </button>
      <Link href="/app/fiscal/organizador" className="mt-4 block text-center text-sm text-white/60 underline">
        Sou da organização: ver todos os postos
      </Link>
    </main>
  );
}

/* ---------------- 2. Posto ---------------- */

type Aviso = { texto: string; ids: string[] } | null;

function Posto({ fiscal, p }: { fiscal: string; p: number }) {
  const prova = PROVAS[p];
  const comErros = p === PROVA_COM_ERROS;
  const regs = useRegistros(p);
  const online = useOnline();
  const agora = useAgora();
  const [aviso, setAviso] = useState<Aviso>(null);
  const [corrigir, setCorrigir] = useState<number | null>(null);
  const [historico, setHistorico] = useState(false);
  const [qr, setQr] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const pendentes = regs.filter((r) => !r.enviado).length;

  // "Sincroniza" a fila quando há internet
  useEffect(() => {
    if (!online || pendentes === 0) return;
    const ini = setTimeout(() => setEnviando(true), 0);
    const t = setTimeout(() => {
      salvarRegistros(p, lerRegistros(p).map((r) => (r.enviado ? r : { ...r, enviado: true })));
      setEnviando(false);
    }, 1200);
    return () => {
      clearTimeout(ini);
      clearTimeout(t);
    };
  }, [online, pendentes, p]);

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(null), 5000);
    return () => clearTimeout(t);
  }, [aviso]);

  const estados = useMemo(() => EQUIPES.map((_, e) => estadoEquipe(regs, e, comErros)), [regs, comErros]);
  const ranking = useMemo(
    () =>
      estados
        .map((s, e) => ({ e, t: s.tempo }))
        .filter((x): x is { e: number; t: number } => x.t !== undefined)
        .sort((a, b) => a.t - b.t)
        .map((x) => x.e),
    [estados],
  );
  const concluidas = ranking.length;

  function registrar(e: number, tipo: TipoRegistro, valor: number) {
    const r: Registro = { id: novoId(), equipe: e, tipo, valor, hora: agoraMs(), enviado: false };
    salvarRegistros(p, [...lerRegistros(p), r]);
    const msg =
      tipo === "erros" ? `${EQUIPES[e].nome}: ${valor} erro${valor === 1 ? "" : "s"}` : `${NOMES_TIPO[tipo]} da ${EQUIPES[e].nome} às ${horaCurta(valor)}`;
    setAviso({ texto: msg, ids: [r.id] });
  }

  function anular(ids: string[]) {
    salvarRegistros(
      p,
      lerRegistros(p).map((r) => (ids.includes(r.id) ? { ...r, anulado: true, enviado: false } : r)),
    );
  }

  function preencherExemplo() {
    const base = agoraMs();
    const novos: Registro[] = [];
    EQUIPES.forEach((_, e) => {
      if (estados[e].largada !== undefined || e === 7 || e === 9) return;
      const dur = TEMPOS[e][p] * 1000;
      if (e === 5 || e === 8) {
        // ainda na prova
        novos.push({ id: novoId(), equipe: e, tipo: "largada", valor: base - 70_000 - e * 9000, hora: base, enviado: false });
        return;
      }
      const erros = comErros ? (e * 7) % 4 : 0;
      const ch = base - (10 - e) * 45_000;
      const la = ch - dur + erros * PENALIDADE_ERRO * 1000;
      novos.push({ id: novoId(), equipe: e, tipo: "largada", valor: la, hora: base, enviado: false });
      novos.push({ id: novoId(), equipe: e, tipo: "chegada", valor: ch, hora: base, enviado: false });
      if (comErros) novos.push({ id: novoId(), equipe: e, tipo: "erros", valor: erros, hora: base, enviado: false });
    });
    salvarRegistros(p, [...lerRegistros(p), ...novos]);
  }

  function zerar() {
    salvarRegistros(p, []);
  }

  return (
    <main className="mx-auto max-w-lg pb-32">
      {/* topo */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/90 px-4 pt-3 pb-3 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={() => salvarSessao(null)}
            className="flex items-center gap-1 text-sm text-white/60"
            aria-label="Sair do posto"
          >
            <ChevronLeft className="h-4 w-4" /> Sair
          </button>
          <span className="text-xs text-white/60">
            Fiscal: <strong className="text-white">{fiscal}</strong>
          </span>
          <span className="font-mono text-sm tabular-nums">{horaCurta(agora)}</span>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2"
            style={{ borderColor: COR, color: COR, background: `${COR}14` }}
          >
            <IconeProva id={prova.id} size={28} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-wider uppercase" style={{ color: COR }}>
              Posto da prova {prova.id} · km {prova.km}
            </p>
            <h1 className={`${T} truncate text-2xl leading-tight`}>{prova.nome}</h1>
          </div>
        </div>

        {/* conexão */}
        <div
          className="mt-3 flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm"
          style={{
            background: !online ? "rgb(250 204 21 / 0.14)" : "rgb(34 197 94 / 0.12)",
            color: !online ? "#FDE68A" : "#BBF7D0",
          }}
          role="status"
        >
          {!online ? (
            <>
              <CloudOff className="h-4 w-4 shrink-0" />
              <span className="flex-1">
                <strong>Sem internet.</strong> {pendentes} registro{pendentes === 1 ? "" : "s"} guardado{pendentes === 1 ? "" : "s"} no celular
              </span>
            </>
          ) : enviando || pendentes > 0 ? (
            <>
              <CloudUpload className="h-4 w-4 shrink-0 animate-pulse" />
              <span className="flex-1">Enviando {pendentes} registro{pendentes === 1 ? "" : "s"}…</span>
            </>
          ) : (
            <>
              <Check className="h-4 w-4 shrink-0" />
              <span className="flex-1">Tudo enviado para a organização</span>
            </>
          )}
          <button
            onClick={() => definirOnline(!online)}
            className="flex shrink-0 items-center gap-1 rounded-full bg-black/30 px-2.5 py-1 text-xs font-semibold"
          >
            {online ? <WifiOff className="h-3.5 w-3.5" /> : <Wifi className="h-3.5 w-3.5" />}
            {online ? "Simular sem sinal" : "Voltar o sinal"}
          </button>
        </div>
      </header>

      {/* resumo */}
      <div className="flex items-end justify-between px-4 pt-5 pb-3">
        <p className="text-sm text-white/70">
          <strong className="text-white">{concluidas}</strong> de 10 equipes concluíram
        </p>
        {comErros && <p className="text-xs text-white/50">Cada erro = +{PENALIDADE_ERRO}s</p>}
      </div>

      {/* equipes */}
      <ul className="space-y-2 px-4">
        {EQUIPES.map((eq, e) => {
          const s = estados[e];
          const pos = ranking.indexOf(e);
          const correndo = s.largada !== undefined && s.chegada === undefined;
          const faltaErros = comErros && s.chegada !== undefined && s.erros === undefined;
          return (
            <li
              key={eq.id}
              className="rounded-2xl border bg-[#141414] p-3"
              style={{ borderColor: correndo ? `${COR}88` : "rgb(255 255 255 / 0.08)" }}
            >
              <div className="flex items-center gap-3">
                <span className="w-7 shrink-0 text-center font-mono text-sm text-white/45">#{numero(e)}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{eq.nome}</p>
                  <p className="text-xs text-white/55">
                    {s.tempo !== undefined ? (
                      <>
                        Concluiu · {pos + 1}º no posto
                        {s.erros ? ` · ${s.erros} erro${s.erros === 1 ? "" : "s"}` : ""}
                      </>
                    ) : correndo ? (
                      <>Largou às {horaCurta(s.largada!)}</>
                    ) : faltaErros ? (
                      <>Chegou. Falta anotar os erros</>
                    ) : (
                      <>Aguardando</>
                    )}
                    {s.pendente && !online && <span className="text-amber-200"> · no celular</span>}
                  </p>
                </div>

                {s.tempo !== undefined ? (
                  <button onClick={() => setCorrigir(e)} className="text-right" aria-label={`Corrigir ${eq.nome}`}>
                    <span className={`${T} block text-2xl leading-none tabular-nums`}>{cronometro(s.tempo)}</span>
                    <span className="text-[11px] text-white/50 underline">corrigir</span>
                  </button>
                ) : correndo ? (
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-lg tabular-nums" style={{ color: COR }}>
                      {cronometro((agora - s.largada!) / 1000)}
                    </span>
                    <button
                      onClick={() => registrar(e, "chegada", agoraMs())}
                      className="rounded-xl bg-[#F5F3EE] px-4 py-3 font-bold text-black"
                    >
                      Chegou
                    </button>
                  </div>
                ) : !faltaErros ? (
                  <button
                    onClick={() => registrar(e, "largada", agoraMs())}
                    className="rounded-xl px-5 py-3 font-bold text-black"
                    style={{ background: COR }}
                  >
                    Largou
                  </button>
                ) : null}
              </div>
              {faltaErros && <Erros onConfirmar={(n) => registrar(e, "erros", n)} />}
            </li>
          );
        })}
      </ul>

      {/* ferramentas */}
      <div className="mt-6 grid grid-cols-2 gap-2 px-4">
        <Ferramenta onClick={() => setHistorico(true)} icone={<History className="h-4 w-4" />}>
          Histórico ({regs.length})
        </Ferramenta>
        <Ferramenta onClick={() => setQr(true)} icone={<QrCode className="h-4 w-4" />}>
          Plano B: QR Code
        </Ferramenta>
        <Ferramenta onClick={preencherExemplo} icone={<Sparkles className="h-4 w-4" />}>
          Preencher exemplo
        </Ferramenta>
        <Ferramenta onClick={zerar} icone={<RotateCcw className="h-4 w-4" />}>
          Zerar posto
        </Ferramenta>
      </div>
      <p className="mt-4 px-4 text-center text-xs text-white/45">
        Os registros ficam guardados no celular. Pode fechar o app ou ficar sem sinal que nada se perde.
      </p>

      {/* aviso com desfazer */}
      {aviso && (
        <div className="fixed inset-x-0 bottom-4 z-40 mx-auto flex max-w-lg items-center gap-3 px-4">
          <div className="flex flex-1 items-center gap-3 rounded-2xl bg-[#F5F3EE] px-4 py-3 text-black shadow-2xl">
            <Check className="h-5 w-5 shrink-0 text-green-700" />
            <span className="flex-1 text-sm font-medium">{aviso.texto}</span>
            <button
              onClick={() => {
                anular(aviso.ids);
                setAviso(null);
              }}
              className="text-sm font-bold underline"
              style={{ color: "#C2410C" }}
            >
              Desfazer
            </button>
          </div>
        </div>
      )}

      {corrigir !== null && (
        <Folha titulo={`Corrigir ${EQUIPES[corrigir].nome}`} fechar={() => setCorrigir(null)}>
          <p className="mb-3 text-sm text-white/65">
            Anule o registro errado e marque de novo na lista. Nada é apagado: a organização vê o que foi corrigido.
          </p>
          <ListaRegistros regs={regs.filter((r) => r.equipe === corrigir)} anular={(id) => anular([id])} />
        </Folha>
      )}

      {historico && (
        <Folha titulo="Histórico do posto" fechar={() => setHistorico(false)}>
          {regs.length === 0 ? (
            <p className="text-sm text-white/60">Nenhum registro ainda.</p>
          ) : (
            <ListaRegistros regs={[...regs].reverse()} anular={(id) => anular([id])} mostrarEquipe />
          )}
        </Folha>
      )}

      {qr && (
        <Folha titulo="Plano B: QR Code" fechar={() => setQr(false)}>
          <CodigoQR p={p} regs={regs} />
        </Folha>
      )}
    </main>
  );
}

function Erros({ onConfirmar }: { onConfirmar: (n: number) => void }) {
  const [n, setN] = useState(0);
  return (
    <div className="mt-3 flex items-center gap-2 rounded-xl bg-black/40 p-2">
      <span className="flex-1 pl-2 text-sm text-white/80">Erros no alvo</span>
      <button onClick={() => setN(Math.max(0, n - 1))} className="rounded-lg bg-white/10 p-3" aria-label="Menos um erro">
        <Minus className="h-4 w-4" />
      </button>
      <span className={`${T} w-8 text-center text-2xl`}>{n}</span>
      <button onClick={() => setN(Math.min(12, n + 1))} className="rounded-lg bg-white/10 p-3" aria-label="Mais um erro">
        <Plus className="h-4 w-4" />
      </button>
      <button onClick={() => onConfirmar(n)} className="rounded-lg px-4 py-3 font-bold text-black" style={{ background: COR }}>
        OK
      </button>
    </div>
  );
}

function Ferramenta({ onClick, icone, children }: { onClick: () => void; icone: ReactNode; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#141414] py-3 text-sm font-semibold text-white/85"
    >
      {icone}
      {children}
    </button>
  );
}

function ListaRegistros({
  regs,
  anular,
  mostrarEquipe,
}: {
  regs: Registro[];
  anular: (id: string) => void;
  mostrarEquipe?: boolean;
}) {
  return (
    <ul className="divide-y divide-white/10">
      {regs.map((r) => (
        <li key={r.id} className={`flex items-center gap-3 py-2.5 text-sm ${r.anulado ? "opacity-45" : ""}`}>
          <div className="min-w-0 flex-1">
            <p className={r.anulado ? "line-through" : ""}>
              {mostrarEquipe && <strong>{EQUIPES[r.equipe].nome} · </strong>}
              {NOMES_TIPO[r.tipo]}: {r.tipo === "erros" ? r.valor : horaCurta(r.valor)}
            </p>
            <p className="text-xs text-white/50">
              anotado às {horaCurta(r.hora)} · {r.anulado ? "anulado" : r.enviado ? "enviado ✓" : "no celular"}
            </p>
          </div>
          {!r.anulado && (
            <button onClick={() => anular(r.id)} className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold">
              Anular
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

function CodigoQR({ p, regs }: { p: number; regs: Registro[] }) {
  const [svg, setSvg] = useState("");
  const dados = useMemo(() => {
    const validos = regs.filter((r) => !r.anulado).map((r) => [r.equipe, r.tipo[0], r.valor]);
    return JSON.stringify({ e: "gto2027", p: p + 1, r: validos });
  }, [regs, p]);

  useEffect(() => {
    let vivo = true;
    QRCode.toString(dados, { type: "svg", margin: 1, errorCorrectionLevel: "L", color: { dark: "#000", light: "#fff" } })
      .then((s) => vivo && setSvg(s))
      .catch(() => vivo && setSvg(""));
    return () => {
      vivo = false;
    };
  }, [dados]);

  return (
    <div>
      <p className="mb-4 text-sm text-white/65">
        Se o celular nunca pegar sinal, a organização lê este código com o celular dela na chegada e recebe todos os
        registros do posto de uma vez.
      </p>
      <div className="mx-auto w-64 rounded-2xl bg-white p-3">
        {svg ? (
          <div dangerouslySetInnerHTML={{ __html: svg }} />
        ) : (
          <div className="aspect-square animate-pulse rounded bg-black/10" />
        )}
      </div>
      <p className="mt-3 text-center text-xs text-white/50">
        {regs.filter((r) => !r.anulado).length} registros do posto {p + 1}
      </p>
    </div>
  );
}

function Folha({ titulo, fechar, children }: { titulo: string; fechar: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70" onClick={fechar}>
      <div
        className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border-t border-white/10 bg-[#111] p-5"
        onClick={(ev) => ev.stopPropagation()}
        role="dialog"
        aria-label={titulo}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className={`${T} text-2xl`}>{titulo}</h2>
          <button onClick={fechar} className="rounded-full bg-white/10 p-2" aria-label="Fechar">
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
