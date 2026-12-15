"use client";

import { Anton } from "next/font/google";
import Link from "next/link";
import { Check, ChevronLeft, CloudOff, Megaphone, Radio, Smartphone, Trophy } from "lucide-react";
import { useState } from "react";
import { EQUIPES, EVENTO, PROVAS, RESULTADOS, formatarTempo } from "@/lib/demo/circuito";
import { IconeProva } from "../../resultados/IconesProvas";
import { estadoEquipe, useTodosPostos, type Registro } from "../registros";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const COR = "#FA690F";
const T = "font-[family-name:var(--font-anton)] uppercase tracking-wide";

const FISCAIS = ["Taís", "Marcos", "Juliana", "Rafael", "Bruna", "Diego", "Carla", "Paulo", "Lia", "Edson"];

type Situacao = "completo" | "andamento" | "semSinal" | "aguardando";

type Resumo = {
  p: number;
  fiscal: string;
  concluidas: number;
  situacao: Situacao;
  detalhe: string;
  podio: { e: number; tempo: number }[];
  aoVivo: boolean;
};

/** Situação de demonstração dos postos que não foram usados neste aparelho */
function postoDemo(p: number): Resumo {
  const podio = RESULTADOS[p].slice(0, 3).map((l) => ({ e: l.equipe, tempo: l.tempo }));
  if (p <= 5)
    return { p, fiscal: FISCAIS[p], concluidas: 10, situacao: "completo", detalhe: `Tudo enviado · ${48 - p * 6} min atrás`, podio, aoVivo: false };
  if (p === 6)
    return { p, fiscal: FISCAIS[p], concluidas: 7, situacao: "andamento", detalhe: "Recebendo agora", podio, aoVivo: false };
  if (p === 7)
    return { p, fiscal: FISCAIS[p], concluidas: 4, situacao: "semSinal", detalhe: "Sem sinal há 12 min · 9 registros guardados no celular do fiscal", podio: [], aoVivo: false };
  return { p, fiscal: FISCAIS[p], concluidas: 0, situacao: "aguardando", detalhe: "Equipes ainda não chegaram", podio: [], aoVivo: false };
}

function postoReal(p: number, regs: Registro[]): Resumo {
  const estados = EQUIPES.map((_, e) => estadoEquipe(regs, e, p === 3));
  const feitos = estados
    .map((s, e) => ({ e, tempo: s.tempo }))
    .filter((x): x is { e: number; tempo: number } => x.tempo !== undefined)
    .sort((a, b) => a.tempo - b.tempo);
  const pend = regs.filter((r) => !r.enviado).length;
  const situacao: Situacao = pend > 0 ? "semSinal" : feitos.length === 10 ? "completo" : feitos.length || regs.length ? "andamento" : "aguardando";
  return {
    p,
    fiscal: "neste aparelho",
    concluidas: feitos.length,
    situacao,
    detalhe: pend > 0 ? `${pend} registro${pend === 1 ? "" : "s"} ainda no celular do fiscal` : regs.length ? "Tudo recebido" : "Equipes ainda não chegaram",
    podio: feitos.slice(0, 3),
    aoVivo: true,
  };
}

const CHIP: Record<Situacao, { texto: string; cor: string; fundo: string }> = {
  completo: { texto: "Concluído", cor: "#BBF7D0", fundo: "rgb(34 197 94 / 0.14)" },
  andamento: { texto: "Em andamento", cor: "#FED7AA", fundo: "rgb(250 105 15 / 0.16)" },
  semSinal: { texto: "Sem sinal", cor: "#FDE68A", fundo: "rgb(250 204 21 / 0.14)" },
  aguardando: { texto: "Aguardando", cor: "rgb(255 255 255 / 0.6)", fundo: "rgb(255 255 255 / 0.06)" },
};

export function Organizador() {
  const todos = useTodosPostos(PROVAS.length);
  const [publicado, setPublicado] = useState(false);
  const [confirmar, setConfirmar] = useState(false);

  const postos = PROVAS.map((_, p) => (todos[p] && todos[p]!.length ? postoReal(p, todos[p]!) : postoDemo(p)));
  const completos = postos.filter((x) => x.situacao === "completo").length;
  const semSinal = postos.filter((x) => x.situacao === "semSinal").length;

  return (
    <div className={`${anton.variable} min-h-screen bg-[#0a0a0a] text-[#F5F3EE]`}>
      <main className="mx-auto max-w-3xl px-4 pt-6 pb-20">
        <Link href="/app/fiscal" className="flex items-center gap-1 text-sm text-white/60">
          <ChevronLeft className="h-4 w-4" /> Painel do fiscal
        </Link>
        <p className="mt-5 text-xs font-bold tracking-[0.3em] text-white/60 uppercase">Central da organização · demonstração</p>
        <h1 className={`${T} mt-2 text-5xl leading-none`}>
          {EVENTO.nome} <span style={{ color: COR }}>{EVENTO.edicao}</span>
        </h1>

        <div className="mt-6 grid grid-cols-3 gap-2">
          {[
            [completos, "postos concluídos"],
            [PROVAS.length - completos - semSinal, "postos abertos"],
            [semSinal, "sem sinal agora"],
          ].map(([n, t]) => (
            <div key={t as string} className="rounded-2xl border border-white/10 bg-[#141414] p-4">
              <p className={`${T} text-4xl leading-none`}>{n}</p>
              <p className="mt-1 text-xs text-white/60">{t}</p>
            </div>
          ))}
        </div>

        <ul className="mt-6 space-y-2">
          {postos.map((x) => {
            const prova = PROVAS[x.p];
            const chip = CHIP[x.situacao];
            return (
              <li key={prova.id} className="rounded-2xl border border-white/10 bg-[#141414] p-4">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2"
                    style={{ borderColor: COR, color: COR, background: `${COR}14` }}
                  >
                    <IconeProva id={prova.id} size={24} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">
                      {prova.id}. {prova.nome}
                    </p>
                    <p className="flex items-center gap-1 truncate text-xs text-white/55">
                      {x.aoVivo && <Smartphone className="h-3 w-3 shrink-0" />}Fiscal: {x.fiscal}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold" style={{ color: chip.cor, background: chip.fundo }}>
                    {chip.texto}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full transition-all" style={{ width: `${x.concluidas * 10}%`, background: COR }} />
                  </div>
                  <span className="text-xs text-white/60 tabular-nums">{x.concluidas}/10 equipes</span>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-white/55">
                  {x.situacao === "semSinal" ? (
                    <CloudOff className="h-3.5 w-3.5 text-amber-200" />
                  ) : x.situacao === "completo" ? (
                    <Check className="h-3.5 w-3.5 text-green-300" />
                  ) : (
                    <Radio className="h-3.5 w-3.5" />
                  )}
                  {x.detalhe}
                </p>
                {x.podio.length > 0 && (
                  <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-white/75">
                    {x.podio.map((d, i) => (
                      <span key={d.e}>
                        {i + 1}º {EQUIPES[d.e].nome} <span className="text-white/45">{formatarTempo(d.tempo)}</span>
                      </span>
                    ))}
                  </p>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-8 rounded-2xl border p-5" style={{ borderColor: `${COR}66`, background: `${COR}10` }}>
          {publicado ? (
            <>
              <p className={`${T} text-2xl`}>Resultado publicado</p>
              <p className="mt-1 text-sm text-white/70">Os atletas já podem ver o pódio, o mapa e o desempenho de cada equipe.</p>
              <Link
                href="/app/resultados"
                className="mt-4 inline-flex items-center gap-2 rounded-xl px-5 py-3 font-bold text-black"
                style={{ background: COR }}
              >
                <Trophy className="h-4 w-4" /> Ver resultado publicado
              </Link>
            </>
          ) : confirmar ? (
            <>
              <p className="font-semibold">
                {completos < PROVAS.length
                  ? `Ainda faltam ${PROVAS.length - completos} postos. Publicar mesmo assim como resultado parcial?`
                  : "Todos os postos concluídos. Publicar o resultado oficial?"}
              </p>
              <div className="mt-4 flex gap-2">
                <button onClick={() => setPublicado(true)} className="rounded-xl px-5 py-3 font-bold text-black" style={{ background: COR }}>
                  Publicar
                </button>
                <button onClick={() => setConfirmar(false)} className="rounded-xl bg-white/10 px-5 py-3 font-semibold">
                  Voltar
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="text-sm text-white/70">
                Quando os postos terminarem, a organização confere e publica. A classificação é calculada sozinha.
              </p>
              <button
                onClick={() => setConfirmar(true)}
                className="mt-4 inline-flex items-center gap-2 rounded-xl px-5 py-3 font-bold text-black"
                style={{ background: COR }}
              >
                <Megaphone className="h-4 w-4" /> Publicar resultado
              </button>
            </>
          )}
        </div>
        <p className="mt-4 text-center text-xs text-white/45">
          Nesta demonstração, o posto que você usar no painel do fiscal aparece aqui com o ícone de celular (no mesmo
          aparelho). Na versão real, cada fiscal usa o próprio celular e tudo chega pela internet.
        </p>
      </main>
    </div>
  );
}
