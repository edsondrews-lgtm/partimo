"use client";

import { Anton } from "next/font/google";
import Link from "next/link";
import { ChevronRight, MapPin, Mountain, Trophy, Users, X } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  EQUIPES,
  EVENTO,
  GERAL,
  POSICOES,
  PROVAS,
  RESULTADOS,
  TEMPOS,
  duelo,
  formatarTempo,
} from "@/lib/demo/circuito";
import { IconeProva } from "./IconesProvas";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });

/* Cores: laranja do 100 Rumo para destaque, azul para a equipe comparada (validadas no fundo escuro) */
const COR = "#FA690F";
const COR_B = "#0EA5E9";
const MEDALHA = ["#F5C04A", "#C9CED6", "#CD7F4A"];

const T = "font-[family-name:var(--font-anton)] uppercase tracking-wide";

type Painel = { tipo: "prova"; p: number } | { tipo: "equipe"; e: number } | null;

/* ================================================================== */
/* Peças                                                              */
/* ================================================================== */

function Sigla({ e, tamanho = "h-10 w-10 text-xs", destaque }: { e: number; tamanho?: string; destaque?: string }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full border font-bold ${tamanho}`}
      style={{
        borderColor: destaque ?? "rgb(255 255 255 / 0.15)",
        background: destaque ? `${destaque}22` : "#1c1c1c",
        color: destaque ?? "#F5F3EE",
      }}
    >
      {EQUIPES[e].sigla}
    </span>
  );
}

function corPosicao(pos: number) {
  if (pos <= 3) return MEDALHA[pos - 1];
  return `rgb(255 255 255 / ${0.32 - pos * 0.022})`;
}

/** 10 quadradinhos: a colocação da equipe em cada prova */
function Faixa({ e }: { e: number }) {
  return (
    <div className="flex gap-[3px]" aria-label="Colocação em cada prova">
      {POSICOES[e].map((pos, p) => (
        <span
          key={p}
          title={`${PROVAS[p].nome}: ${pos}º`}
          className="flex h-5 w-5 items-center justify-center rounded-[4px] text-[9px] font-bold"
          style={{ background: corPosicao(pos), color: pos <= 3 ? "#0a0a0a" : "rgb(255 255 255 / 0.75)" }}
        >
          {pos}
        </span>
      ))}
    </div>
  );
}

/* ================================================================== */
/* Pódio                                                              */
/* ================================================================== */

function Podio({ abrir }: { abrir: (e: number) => void }) {
  const [subiu, setSubiu] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSubiu(true), 150);
    return () => clearTimeout(t);
  }, []);
  const ordem = [GERAL[1], GERAL[0], GERAL[2]];
  const alturas = ["h-28", "h-40", "h-20"];
  return (
    <div className="grid grid-cols-3 items-end gap-2 sm:gap-4">
      {ordem.map((g, k) => {
        const pos = g.posicao;
        return (
          <button key={g.equipe} onClick={() => abrir(g.equipe)} className="group flex flex-col items-center text-center">
            {pos === 1 && <Trophy className="mb-2 h-7 w-7" style={{ color: MEDALHA[0] }} />}
            <Sigla e={g.equipe} tamanho={pos === 1 ? "h-16 w-16 text-sm" : "h-12 w-12 text-xs"} destaque={MEDALHA[pos - 1]} />
            <p className={`${T} mt-2 text-base leading-tight sm:text-xl`}>{EQUIPES[g.equipe].nome}</p>
            <p className="text-xs text-white/60">{g.pontos} pts</p>
            <div
              className={`mt-3 flex w-full items-start justify-center rounded-t-xl pt-3 transition-all duration-700 ease-out ${
                subiu ? alturas[k] : "h-0"
              }`}
              style={{
                background: `linear-gradient(180deg, ${MEDALHA[pos - 1]}, ${MEDALHA[pos - 1]}55)`,
                transitionDelay: `${[200, 0, 400][k]}ms`,
              }}
            >
              <span className={`${T} text-4xl text-black/80`}>{pos}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

/* ================================================================== */
/* Mapa                                                               */
/* ================================================================== */

/** curva suave (Catmull-Rom) passando por todos os pontos */
function caminho(pts: { x: number; y: number }[]) {
  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x},${c1.y} ${c2.x},${c2.y} ${p2.x},${p2.y}`;
  }
  return d;
}

function Mapa({ abrir, ativa }: { abrir: (p: number) => void; ativa: number | null }) {
  const d = useMemo(() => caminho(PROVAS), []);
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0f0f0f]">
      <svg viewBox="0 0 400 760" className="block h-auto w-full" role="img" aria-label="Mapa do percurso com as 10 provas">
        <defs>
          <pattern id="grade" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="#fff" strokeOpacity=".04" />
          </pattern>
        </defs>
        <g className="pointer-events-none">
        <rect width="400" height="760" fill="url(#grade)" />
        {/* curvas de nível */}
        <g fill="none" stroke="#fff" strokeOpacity=".06">
          {[60, 95, 130, 165].map((r) => (
            <ellipse key={r} cx="70" cy="330" rx={r} ry={r * 0.7} />
          ))}
          {[50, 85, 120].map((r) => (
            <ellipse key={r} cx="250" cy="110" rx={r * 1.2} ry={r * 0.6} />
          ))}
        </g>
        {/* rio */}
        <path d="M-10 600 C80 560 140 590 210 566 S330 520 420 540" stroke="#0EA5E9" strokeOpacity=".35" strokeWidth="10" fill="none" strokeLinecap="round" />
        <text x="350" y="530" fill="#0EA5E9" fillOpacity=".6" fontSize="11" fontStyle="italic">rio</text>
        {/* mata */}
        <g fill="#22c55e" fillOpacity=".12">
          <circle cx="320" cy="220" r="46" />
          <circle cx="290" cy="170" r="34" />
          <circle cx="350" cy="170" r="28" />
        </g>

        {/* trilha */}
        <path d={d} fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
        <path
          d={d}
          fill="none"
          stroke={COR}
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          className="animate-[desenhar_3s_ease-out_forwards]"
          style={{ strokeDashoffset: 1 }}
        />

        {/* largada e chegada */}
        <text x={PROVAS[0].x} y={PROVAS[0].y + 36} textAnchor="middle" fill="#fff" fillOpacity=".55" fontSize="11" letterSpacing="2">
          LARGADA
        </text>
        <text x={PROVAS[9].x} y={PROVAS[9].y - 26} textAnchor="middle" fill="#fff" fillOpacity=".55" fontSize="11" letterSpacing="2">
          CHEGADA
        </text>

        </g>
        {PROVAS.map((p, i) => {
          const venc = RESULTADOS[i][0].equipe;
          const sel = ativa === i;
          const direita = p.x < 200;
          return (
            <g
              key={p.id}
              role="button"
              tabIndex={0}
              aria-label={`Prova ${p.id}: ${p.nome}. Melhor: ${EQUIPES[venc].nome}`}
              onClick={() => abrir(i)}
              onKeyDown={(ev) => (ev.key === "Enter" || ev.key === " ") && abrir(i)}
              className="cursor-pointer outline-none"
            >
              <circle cx={p.x} cy={p.y} r="30" fill="transparent" />
              {sel && <circle cx={p.x} cy={p.y} r="26" fill={COR} fillOpacity=".25" className="animate-ping origin-center [transform-box:fill-box]" />}
              <circle cx={p.x} cy={p.y} r="19" fill={sel ? COR : "#0a0a0a"} stroke={COR} strokeWidth="2.5" />
              <g style={{ color: sel ? "#0a0a0a" : COR }}>
                <IconeProva id={p.id} x={p.x - 11} y={p.y - 11} size={22} />
              </g>
              <circle cx={p.x + 15} cy={p.y - 15} r="8" fill="#F5F3EE" />
              <text x={p.x + 15} y={p.y - 11.5} textAnchor="middle" fontSize="10" fontWeight="800" fill="#0a0a0a">
                {p.id}
              </text>
              <text
                x={direita ? p.x + 30 : p.x - 30}
                y={p.y - 1}
                textAnchor={direita ? "start" : "end"}
                fontSize="12.5"
                fontWeight="600"
                fill="#F5F3EE"
              >
                {p.nome}
              </text>
              <text x={direita ? p.x + 30 : p.x - 30} y={p.y + 15} textAnchor={direita ? "start" : "end"} fontSize="11" fill="#fff" fillOpacity=".55">
                {p.km} km · melhor: {EQUIPES[venc].sigla}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="pointer-events-none absolute right-4 bottom-4 rounded-full bg-black/60 px-3 py-1.5 text-xs text-white/70 backdrop-blur">
        Toque numa prova
      </p>
    </div>
  );
}

/* ================================================================== */
/* Painel lateral / de baixo                                          */
/* ================================================================== */

function Gaveta({ aberto, fechar, children }: { aberto: boolean; fechar: () => void; children: ReactNode }) {
  useEffect(() => {
    if (!aberto) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && fechar();
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [aberto, fechar]);
  return (
    <div className={`fixed inset-0 z-50 ${aberto ? "visible" : "pointer-events-none invisible delay-300"}`} aria-hidden={!aberto}>
      <div className={`absolute inset-0 bg-black/60 transition-opacity ${aberto ? "opacity-100" : "opacity-0"}`} onClick={fechar} />
      <aside
        role="dialog"
        aria-modal="true"
        className={`absolute inset-x-0 bottom-0 max-h-[88svh] overflow-y-auto rounded-t-3xl border-t border-white/10 bg-[#121212] transition-transform duration-300 lg:inset-y-0 lg:right-0 lg:left-auto lg:max-h-none lg:w-[460px] lg:rounded-none lg:border-t-0 lg:border-l ${
          aberto ? "translate-y-0 lg:translate-x-0" : "translate-y-full lg:translate-x-full lg:translate-y-0"
        }`}
      >
        <div className="sticky top-0 z-10 flex justify-between bg-[#121212]/95 px-5 pt-3 pb-2 backdrop-blur">
          <span className="mx-auto h-1.5 w-12 rounded-full bg-white/20 lg:hidden" />
          <button onClick={fechar} aria-label="Fechar" className="absolute top-3 right-4 rounded-full bg-white/10 p-2">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="px-5 pb-10">{children}</div>
      </aside>
    </div>
  );
}

function DetalheProva({ p, abrirEquipe }: { p: number; abrirEquipe: (e: number) => void }) {
  const prova = PROVAS[p];
  const linhas = RESULTADOS[p];
  const pior = linhas[linhas.length - 1].tempo;
  const venc = linhas[0];
  return (
    <div>
      <div className="flex items-center gap-4">
        <span
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2"
          style={{ borderColor: COR, color: COR, background: `${COR}14` }}
        >
          <IconeProva id={prova.id} className="h-9 w-9" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-bold tracking-widest uppercase" style={{ color: COR }}>
            Prova {String(prova.id).padStart(2, "0")} · {prova.tipo} · km {prova.km}
          </p>
          <h3 className={`${T} mt-1 text-4xl leading-none`}>{prova.nome}</h3>
        </div>
      </div>
      <p className="mt-2 text-white/70">{prova.descricao}</p>

      <div className="mt-5 flex items-center gap-4 rounded-2xl border p-4" style={{ borderColor: `${MEDALHA[0]}66`, background: `${MEDALHA[0]}12` }}>
        <Trophy className="h-8 w-8 shrink-0" style={{ color: MEDALHA[0] }} />
        <div className="min-w-0">
          <p className="text-xs font-bold tracking-wider text-white/60 uppercase">Melhor desempenho</p>
          <p className={`${T} truncate text-2xl`}>{EQUIPES[venc.equipe].nome}</p>
          <p className="text-sm text-white/70">
            {formatarTempo(venc.tempo)} · {formatarTempo(linhas[1].tempo - venc.tempo)} na frente da 2ª
          </p>
        </div>
      </div>

      <p className="mt-6 mb-2 text-xs font-bold tracking-wider text-white/50 uppercase">Todas as equipes</p>
      <ol className="space-y-1.5">
        {linhas.map((l) => (
          <li key={l.equipe}>
            <button
              onClick={() => abrirEquipe(l.equipe)}
              className="flex w-full items-center gap-3 rounded-xl bg-white/[0.03] px-3 py-2.5 text-left hover:bg-white/[0.07]"
            >
              <span className="w-5 text-center text-sm font-bold" style={{ color: l.posicao <= 3 ? MEDALHA[l.posicao - 1] : "rgb(255 255 255 / .5)" }}>
                {l.posicao}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate font-semibold">{EQUIPES[l.equipe].nome}</span>
                  <span className="shrink-0 font-mono text-sm tabular-nums">{formatarTempo(l.tempo)}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${30 + 70 * (1 - (l.tempo - venc.tempo) / (pior - venc.tempo || 1))}%`,
                        background: l.posicao === 1 ? COR : "rgb(255 255 255 / .45)",
                      }}
                    />
                  </div>
                  <span className="w-12 text-right text-xs text-white/50 tabular-nums">
                    {l.diferenca ? `+${formatarTempo(l.diferenca)}` : "—"}
                  </span>
                </div>
              </div>
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-white/40">Barra maior = mais rápido. Pontos por prova: 25, 18, 15, 12, 10, 8, 6, 4, 2, 1.</p>
    </div>
  );
}

/** gráfico da colocação em cada prova (1º no alto) */
function GraficoPosicoes({ a, b, abrirProva }: { a: number; b: number | null; abrirProva: (p: number) => void }) {
  const W = 340;
  const H = 210;
  const m = { l: 26, r: 10, t: 12, b: 24 };
  const x = (p: number) => m.l + (p * (W - m.l - m.r)) / 9;
  const y = (pos: number) => m.t + ((pos - 1) * (H - m.t - m.b)) / 9;
  const linha = (e: number) => POSICOES[e].map((pos, p) => `${p ? "L" : "M"}${x(p)},${y(pos)}`).join(" ");
  const [foco, setFoco] = useState<number | null>(null);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="Colocação da equipe em cada prova">
        {[1, 5, 10].map((pos) => (
          <g key={pos}>
            <line x1={m.l} x2={W - m.r} y1={y(pos)} y2={y(pos)} stroke="#fff" strokeOpacity=".08" />
            <text x={m.l - 8} y={y(pos) + 4} textAnchor="end" fontSize="10" fill="#fff" fillOpacity=".45">
              {pos}º
            </text>
          </g>
        ))}
        {PROVAS.map((_, p) => (
          <text key={p} x={x(p)} y={H - 6} textAnchor="middle" fontSize="10" fill="#fff" fillOpacity={foco === p ? 0.9 : 0.45}>
            {p + 1}
          </text>
        ))}
        {foco !== null && <line x1={x(foco)} x2={x(foco)} y1={m.t} y2={H - m.b} stroke="#fff" strokeOpacity=".25" />}
        {b !== null && <path d={linha(b)} fill="none" stroke={COR_B} strokeWidth="2" strokeLinejoin="round" />}
        <path d={linha(a)} fill="none" stroke={COR} strokeWidth="2" strokeLinejoin="round" />
        {b !== null &&
          POSICOES[b].map((pos, p) => <circle key={p} cx={x(p)} cy={y(pos)} r="4" fill={COR_B} stroke="#121212" strokeWidth="2" />)}
        {POSICOES[a].map((pos, p) => (
          <circle key={p} cx={x(p)} cy={y(pos)} r="4.5" fill={COR} stroke="#121212" strokeWidth="2" />
        ))}
        {/* áreas de toque por prova */}
        {PROVAS.map((_, p) => (
          <rect
            key={p}
            x={x(p) - 15}
            y={0}
            width={30}
            height={H}
            fill="transparent"
            className="cursor-pointer"
            onMouseEnter={() => setFoco(p)}
            onMouseLeave={() => setFoco(null)}
            onClick={() => abrirProva(p)}
          />
        ))}
      </svg>
      <div className="mt-1 h-10 text-sm">
        {foco !== null ? (
          <p>
            <span className="text-white/60">Prova {foco + 1} · {PROVAS[foco].nome}: </span>
            <span className="font-semibold">{EQUIPES[a].sigla} {POSICOES[a][foco]}º</span>
            {b !== null && <span className="font-semibold"> · {EQUIPES[b].sigla} {POSICOES[b][foco]}º</span>}
          </p>
        ) : (
          <p className="text-white/40">Passe o dedo ou o mouse no gráfico. Toque para abrir a prova.</p>
        )}
      </div>
    </div>
  );
}

function DetalheEquipe({
  e,
  abrirProva,
  comparar,
  setComparar,
}: {
  e: number;
  abrirProva: (p: number) => void;
  comparar: number | null;
  setComparar: (v: number | null) => void;
}) {
  const g = GERAL.find((x) => x.equipe === e)!;
  const b = comparar !== null && comparar !== e ? comparar : null;
  const gb = b !== null ? GERAL.find((x) => x.equipe === b)! : null;
  const melhorProva = POSICOES[e].indexOf(Math.min(...POSICOES[e]));
  return (
    <div>
      <div className="flex items-center gap-4">
        <Sigla e={e} tamanho="h-14 w-14 text-sm" destaque={g.posicao <= 3 ? MEDALHA[g.posicao - 1] : undefined} />
        <div className="min-w-0">
          <h3 className={`${T} truncate text-3xl leading-none`}>{EQUIPES[e].nome}</h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-white/60">
            <MapPin className="h-3.5 w-3.5" /> {EQUIPES[e].cidade}
          </p>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-4 gap-2 text-center">
        {[
          ["Geral", `${g.posicao}º`],
          ["Pontos", g.pontos],
          ["Vitórias", g.vitorias],
          ["Pódios", g.podios],
        ].map(([r, v]) => (
          <div key={r} className="rounded-xl bg-white/[0.04] py-3">
            <dd className={`${T} text-2xl`}>{v}</dd>
            <dt className="text-[11px] text-white/50">{r}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-white/70">
        Melhor prova: <strong className="text-white">{PROVAS[melhorProva].nome}</strong> ({POSICOES[e][melhorProva]}º lugar).
      </p>

      <p className="mt-6 text-xs font-bold tracking-wider text-white/50 uppercase">Comparar com</p>
      <div className="mt-2 flex gap-1.5 overflow-x-auto pb-2">
        {GERAL.filter((x) => x.equipe !== e).map((x) => (
          <button
            key={x.equipe}
            onClick={() => setComparar(b === x.equipe ? null : x.equipe)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              b === x.equipe ? "text-black" : "border-white/15 text-white/80"
            }`}
            style={b === x.equipe ? { background: COR_B, borderColor: COR_B } : undefined}
          >
            {EQUIPES[x.equipe].sigla}
          </button>
        ))}
      </div>

      {gb && b !== null && (
        <div className="mt-2 grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-2xl border border-white/10 p-4 text-center">
          <div>
            <p className={`${T} text-4xl`} style={{ color: COR }}>{duelo(e, b)}</p>
            <p className="truncate text-xs text-white/60">{EQUIPES[e].nome}</p>
          </div>
          <p className="text-xs text-white/40">provas na frente</p>
          <div>
            <p className={`${T} text-4xl`} style={{ color: COR_B }}>{duelo(b, e)}</p>
            <p className="truncate text-xs text-white/60">{EQUIPES[b].nome}</p>
          </div>
        </div>
      )}

      <div className="mt-5 flex items-center gap-4 text-xs text-white/70">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 rounded" style={{ background: COR }} /> {EQUIPES[e].nome}
        </span>
        {b !== null && (
          <span className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 rounded" style={{ background: COR_B }} /> {EQUIPES[b].nome}
          </span>
        )}
      </div>
      <p className="mt-1 text-xs font-bold tracking-wider text-white/50 uppercase">Colocação em cada prova</p>
      <GraficoPosicoes a={e} b={b} abrirProva={abrirProva} />

      <table className="mt-4 w-full text-sm">
        <thead>
          <tr className="text-left text-[11px] text-white/45 uppercase">
            <th className="pb-2 font-semibold">Prova</th>
            <th className="pb-2 text-right font-semibold">Tempo</th>
            <th className="pb-2 text-right font-semibold">{EQUIPES[e].sigla}</th>
            {b !== null && <th className="pb-2 text-right font-semibold">{EQUIPES[b].sigla}</th>}
          </tr>
        </thead>
        <tbody>
          {PROVAS.map((p, i) => (
            <tr key={p.id} onClick={() => abrirProva(i)} className="cursor-pointer border-t border-white/5 hover:bg-white/[0.04]">
              <td className="py-2.5 pr-2">
                <span className="inline-flex items-center gap-2">
                  <IconeProva id={p.id} className="h-4 w-4 shrink-0" />
                  {p.nome}
                </span>
              </td>
              <td className="py-2.5 text-right font-mono tabular-nums text-white/70">{formatarTempo(TEMPOS[e][i])}</td>
              <td className="py-2.5 text-right font-bold" style={{ color: POSICOES[e][i] <= 3 ? MEDALHA[POSICOES[e][i] - 1] : undefined }}>
                {POSICOES[e][i]}º
              </td>
              {b !== null && (
                <td className="py-2.5 text-right font-bold" style={{ color: POSICOES[b][i] <= 3 ? MEDALHA[POSICOES[b][i] - 1] : undefined }}>
                  {POSICOES[b][i]}º
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ================================================================== */
/* Página                                                             */
/* ================================================================== */

export function Resultados() {
  const [painel, setPainel] = useState<Painel>(null);
  const [ultimo, setUltimo] = useState<Painel>(null);
  const [comparar, setComparar] = useState<number | null>(null);

  const abrir = (p: Painel) => {
    setPainel(p);
    if (p) setUltimo(p);
  };
  const abrirProva = (p: number) => abrir({ tipo: "prova", p });
  const abrirEquipe = (e: number) => {
    if (painel?.tipo !== "equipe" || painel.e !== e) setComparar(null);
    abrir({ tipo: "equipe", e });
  };
  const fechar = () => setPainel(null);
  const mostrado = painel ?? ultimo;

  // destaques
  const disputa = RESULTADOS.map((l, p) => ({ p, gap: l[1].tempo - l[0].tempo })).sort((a, b) => a.gap - b.gap)[0];
  const [campea, vice, , quarto] = GERAL;
  const maisVitorias = [...GERAL].sort((a, b) => b.vitorias - a.vitorias || a.posicao - b.posicao)[0];
  const vitoriasTop4 = GERAL.slice(0, 4).reduce((s, g) => s + g.vitorias, 0);

  return (
    <div className={`${anton.variable} min-h-screen bg-[#0a0a0a] text-[#F5F3EE]`}>
      {/* topo */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/85 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <span className={`${T} text-base`}>
            {EVENTO.nome} <span style={{ color: COR }}>{EVENTO.edicao}</span>
          </span>
          <nav className="flex gap-4 text-sm text-white/75">
            <a href="#podio">Pódio</a>
            <a href="#mapa">Mapa</a>
            <a href="#geral">Geral</a>
          </nav>
        </div>
      </header>

      {/* abertura */}
      <section id="podio" className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(70% 50% at 50% 0%, ${COR}33, transparent 70%)` }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl px-4 pt-10 pb-12 text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-white/60 uppercase">Resultado oficial · demonstração</p>
          <h1 className={`${T} mt-3 text-6xl leading-none sm:text-8xl`}>
            Resul<span style={{ color: COR }}>tados</span>
          </h1>
          <p className="mt-3 text-white/70">
            {EVENTO.data} · {EVENTO.local}
          </p>
          <div className="mt-5 flex justify-center gap-2 text-sm">
            {[
              [Users, "10 equipes"],
              [Flag10, "10 provas"],
              [Mountain, `${EVENTO.distancia} km`],
            ].map(([I, t]) => {
              const Icone = I as typeof Users;
              return (
                <span key={t as string} className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5">
                  <Icone className="h-4 w-4" style={{ color: COR }} /> {t as string}
                </span>
              );
            })}
          </div>

          <div className="mt-12">
            <Podio abrir={abrirEquipe} />
          </div>
          <p className="mt-6 text-sm text-white/60">
            Quatro equipes brigaram pelo título. A <strong className="text-white">100 Rumo</strong> venceu{" "}
            {campea.vitorias} provas, mas foi a mais regular (pódio em {campea.podios} de 10) e ficou com o título por{" "}
            {campea.pontos - vice.pontos} pontos.
          </p>
        </div>
      </section>

      {/* destaques */}
      <section className="mx-auto grid max-w-6xl gap-3 px-4 sm:grid-cols-3">
        <button onClick={() => abrirEquipe(campea.equipe)} className="rounded-2xl border border-white/10 bg-[#141414] p-5 text-left">
          <p className="text-xs font-bold tracking-wider uppercase" style={{ color: COR }}>Título apertado</p>
          <p className={`${T} mt-1 text-3xl`}>
            {campea.pontos} × {vice.pontos}
          </p>
          <p className="text-sm text-white/60">
            {EQUIPES[campea.equipe].nome} campeã por {campea.pontos - vice.pontos} pontos. Do 1º ao 4º, só{" "}
            {campea.pontos - quarto.pontos} pontos de diferença
          </p>
        </button>
        <button onClick={() => abrirProva(disputa.p)} className="rounded-2xl border border-white/10 bg-[#141414] p-5 text-left">
          <p className="text-xs font-bold tracking-wider uppercase" style={{ color: COR }}>Prova mais disputada</p>
          <p className={`${T} mt-1 text-3xl`}>{PROVAS[disputa.p].nome}</p>
          <p className="text-sm text-white/60">1º e 2º separados por só {disputa.gap} segundos</p>
        </button>
        <button onClick={() => abrirEquipe(maisVitorias.equipe)} className="rounded-2xl border border-white/10 bg-[#141414] p-5 text-left">
          <p className="text-xs font-bold tracking-wider uppercase" style={{ color: COR }}>Mais vitórias</p>
          <p className={`${T} mt-1 text-3xl`}>{EQUIPES[maisVitorias.equipe].nome}</p>
          <p className="text-sm text-white/60">
            {maisVitorias.vitorias} provas vencidas e {maisVitorias.posicao}º no geral. As 4 primeiras dividiram {vitoriasTop4} das 10 vitórias
          </p>
        </button>
      </section>

      {/* mapa */}
      <section id="mapa" className="mx-auto max-w-6xl scroll-mt-14 px-4 pt-16">
        <h2 className={`${T} text-4xl sm:text-5xl`}>
          O <span style={{ color: COR }}>percurso</span>
        </h2>
        <p className="mt-2 max-w-xl text-white/65">
          {EVENTO.distancia} km e 10 provas. Toque num ponto para ver como cada equipe foi e quem teve o melhor desempenho.
        </p>
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,460px)_1fr]">
          <Mapa abrir={abrirProva} ativa={painel?.tipo === "prova" ? painel.p : null} />
          <ol className="space-y-2 self-start">
            {PROVAS.map((p, i) => {
              const v = RESULTADOS[i][0];
              return (
                <li key={p.id}>
                  <button
                    onClick={() => abrirProva(i)}
                    className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-[#141414] px-4 py-3 text-left hover:border-white/25"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10" style={{ color: COR }}>
                      <IconeProva id={p.id} className="h-6 w-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{p.nome}</span>
                      <span className="text-xs text-white/50">
                        Prova {p.id} · {p.tipo} · km {p.km}
                      </span>
                    </span>
                    <span className="text-right">
                      <span className="flex items-center justify-end gap-1 text-xs text-white/50">
                        <Trophy className="h-3 w-3" style={{ color: MEDALHA[0] }} /> melhor
                      </span>
                      <span className="text-sm font-semibold">{EQUIPES[v.equipe].nome}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 text-white/30" />
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* classificação geral */}
      <section id="geral" className="mx-auto max-w-6xl scroll-mt-14 px-4 py-16">
        <h2 className={`${T} text-4xl sm:text-5xl`}>
          Classificação <span style={{ color: COR }}>geral</span>
        </h2>
        <p className="mt-2 text-white/65">Soma dos pontos das 10 provas. Os quadradinhos mostram a colocação em cada uma.</p>
        <ol className="mt-6 space-y-2">
          {GERAL.map((g) => (
            <li key={g.equipe}>
              <button
                onClick={() => abrirEquipe(g.equipe)}
                className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-white/10 bg-[#141414] px-4 py-3 text-left hover:border-white/25"
              >
                <span className={`${T} w-7 text-3xl`} style={{ color: g.posicao <= 3 ? MEDALHA[g.posicao - 1] : "rgb(255 255 255 / .4)" }}>
                  {g.posicao}
                </span>
                <Sigla e={g.equipe} destaque={g.posicao <= 3 ? MEDALHA[g.posicao - 1] : undefined} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{EQUIPES[g.equipe].nome}</span>
                  <span className="text-xs text-white/50">
                    {EQUIPES[g.equipe].cidade} · {g.vitorias} vitória{g.vitorias === 1 ? "" : "s"}
                  </span>
                </span>
                <span className="text-right">
                  <span className={`${T} text-2xl`}>{g.pontos}</span>
                  <span className="block text-[11px] text-white/50">pontos</span>
                </span>
                <span className="w-full sm:w-auto">
                  <Faixa e={g.equipe} />
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-sm text-white/45">
          <span>Equipes, provas e tempos fictícios para demonstração.</span>
          <Link href="/">Resultados pela Partimo</Link>
        </div>
      </footer>

      <Gaveta aberto={painel !== null} fechar={fechar}>
        {mostrado?.tipo === "prova" && <DetalheProva p={mostrado.p} abrirEquipe={abrirEquipe} />}
        {mostrado?.tipo === "equipe" && (
          <DetalheEquipe e={mostrado.e} abrirProva={abrirProva} comparar={comparar} setComparar={setComparar} />
        )}
      </Gaveta>
    </div>
  );
}

function Flag10(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 22V4M4 4h12l-2 4 2 4H4" />
    </svg>
  );
}
