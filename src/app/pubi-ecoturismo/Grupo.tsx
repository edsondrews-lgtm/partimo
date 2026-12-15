"use client";

import {
  ArrowRight,
  CalendarClock,
  ChevronDown,
  FileSignature,
  Footprints,
  Mail,
  MapPin,
  Trophy,
  Users,
  UtensilsCrossed,
  Waves,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type ComponentType, type SVGProps } from "react";
import { Simbolo } from "@/components/Logo";
import { CadastroEquipe, type Prova } from "@/components/inscricao/CadastroEquipe";

/* ================================================================== */
/* Dados do grupo (vindos do perfil público @pubiecoturismo)          */
/* Datas e valores ainda não confirmados: ajustar quando o grupo enviar */
/* ================================================================== */

const GRUPO = {
  nome: "PUBI Ecoturismo",
  cidade: "Barra Bonita - SC",
  instagram: "pubiecoturismo",
  valor: 1000,
};

const PROVAS: Prova[] = [
  {
    id: "trilha-5",
    nome: "5ª Trilha PUBI",
    data: "Data a confirmar",
    dia: "5ª",
    mes: "EDIÇÃO",
    distancia: "Trilha",
    local: GRUPO.cidade,
  },
  {
    id: "canoagem-1",
    nome: "1º Circuito de Canoagem",
    data: "Data a confirmar",
    dia: "1º",
    mes: "CIRCUITO",
    distancia: "Canoagem",
    local: GRUPO.cidade,
  },
];

const moeda = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/* Paleta: noite azul, rio, mata e o âmbar do amanhecer */
const COR = {
  noite: "#0B1E3F",
  noiteClara: "#163463",
  rio: "#0E7490",
  mata: "#166534",
  ambar: "#F59E0B",
  papel: "#F4F6F8",
};

type Icone = ComponentType<SVGProps<SVGSVGElement>>;

/* ================================================================== */
/* Logo (arte própria): lua, mata e rio                               */
/* ================================================================== */

export function LogoPubi({ className = "h-14 w-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill={COR.noite} stroke="#FFFFFF" strokeOpacity=".25" strokeWidth="1.5" />
      <path d="M44 13a8 8 0 1 0 6 12 7 7 0 0 1-6-12Z" fill="#FDE68A" />
      <path d="M14 40 L20 28 L26 40Z M22 40 L29 24 L36 40Z" fill="#22C55E" />
      <path d="M33 40 L39 30 L45 40Z" fill="#16A34A" />
      <path d="M8 44 Q16 40 24 44 T40 44 T56 44" stroke="#38BDF8" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M12 50 Q20 46 28 50 T44 50 T52 50" stroke="#0EA5E9" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

/* ================================================================== */
/* Conteúdo                                                           */
/* ================================================================== */

const PILARES: { t: string; d: string; i: Icone }[] = [
  { t: "Trilhas", d: "Percursos no meio da mata do oeste catarinense.", i: Footprints },
  { t: "Canoagem", d: "Remada no rio, do nascer do sol à chegada.", i: Waves },
  { t: "Competições", d: "Provas por equipe com classificação.", i: Trophy },
  { t: "Gastronomia", d: "Comida boa e confraternização depois da prova.", i: UtensilsCrossed },
];

const HISTORIA = ["1ª Trilha", "2ª Trilha", "3ª Trilha", "4ª Trilha"];

const FAQ = [
  {
    p: "Quando são as próximas provas?",
    r: "As datas da 5ª Trilha PUBI e do 1º Circuito de Canoagem serão anunciadas no Instagram @pubiecoturismo.",
  },
  {
    p: "O valor é por pessoa?",
    r: `Não. Nesta demonstração são ${moeda(GRUPO.valor)} por equipe inteira, pagos uma vez só pelo responsável.`,
  },
  {
    p: "Os integrantes precisam pagar alguma coisa?",
    r: "Não. Eles recebem um e-mail com um código, completam CPF, nascimento e sexo e assinam o termo com o dedo.",
  },
  {
    p: "Menor de idade pode participar?",
    r: "Pode, com autorização. O termo vai para o e-mail do pai ou da mãe, que assina pelo celular.",
  },
];

/* ================================================================== */
/* Página                                                             */
/* ================================================================== */

export function GrupoPubi() {
  const [modo, setModo] = useState<"info" | "cadastro">("info");

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [modo]);

  if (modo === "cadastro") {
    return (
      <CadastroEquipe
        grupo={{ nome: GRUPO.nome, cidade: GRUPO.cidade }}
        provas={PROVAS}
        Logo={LogoPubi}
        corCabecalho="bg-[#0B1E3F]"
        valorEquipe={GRUPO.valor}
        onVoltar={() => setModo("info")}
      />
    );
  }

  const inscrever = () => setModo("cadastro");

  return (
    <div className="min-h-screen pb-24 text-ink lg:pb-0" style={{ background: COR.papel }}>
      <div className="bg-ink px-4 py-2 text-center text-xs text-nevoa">
        <span className="font-semibold text-trilha">Demonstração.</span> Nada é salvo nem cobrado.
      </div>

      {/* ---------------- Capa ---------------- */}
      <header className="relative overflow-hidden text-white" style={{ background: COR.noite }}>
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background: `radial-gradient(60% 50% at 90% 0%, rgb(253 230 138 / 0.16), transparent 70%), radial-gradient(70% 60% at 0% 100%, rgb(14 116 144 / 0.45), transparent 70%), linear-gradient(180deg, ${COR.noite}, ${COR.noiteClara})`,
          }}
        />
        <svg
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-10 w-full sm:h-14"
          aria-hidden="true"
        >
          <path d="M0 30 Q150 10 300 30 T600 30 T900 30 T1200 30" stroke="#38BDF8" strokeOpacity=".35" strokeWidth="2" fill="none" />
          <path d="M0 44 Q150 26 300 44 T600 44 T900 44 T1200 44 V60 H0Z" fill="#FFFFFF" fillOpacity=".04" />
        </svg>

        <div className="relative mx-auto max-w-5xl px-4 pt-6 pb-24 sm:px-6 lg:pt-10 lg:pb-32">
          <div className="flex items-center justify-between">
            <LogoPubi className="h-14 w-14 sm:h-16 sm:w-16" />
            <a
              href={`https://www.instagram.com/${GRUPO.instagram}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold backdrop-blur"
            >
              @{GRUPO.instagram}
            </a>
          </div>

          <p className="mt-12 flex items-center gap-2 text-sm font-semibold tracking-[0.25em] uppercase" style={{ color: COR.ambar }}>
            <MapPin className="h-4 w-4" /> {GRUPO.cidade}
          </p>
          <h1 className="mt-3 font-display text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl">
            PUBI
            <br />
            <span className="text-sky-300">Ecoturismo</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80 sm:text-xl">
            Trilhas, canoagem, competições e gastronomia no oeste de Santa Catarina. Junte sua equipe e venha viver a
            natureza com a gente.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={inscrever}
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-lg font-bold text-ink shadow-lg transition hover:brightness-95"
              style={{ background: COR.ambar }}
            >
              Inscrever minha equipe <ArrowRight className="h-5 w-5" />
            </button>
            <a
              href="#provas"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Ver as provas
            </a>
          </div>
        </div>
      </header>

      {/* ---------------- Pilares ---------------- */}
      <section className="relative mx-auto -mt-10 max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-2 rounded-3xl bg-white p-2 shadow-xl ring-1 ring-black/5 lg:grid-cols-4">
          {PILARES.map(({ t, d, i: I }) => (
            <div key={t} className="rounded-2xl p-4" style={{ background: COR.papel }}>
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                style={{ background: COR.rio }}
              >
                <I className="h-5 w-5" />
              </span>
              <p className="mt-3 font-display text-lg font-bold">{t}</p>
              <p className="mt-1 text-sm leading-snug text-ink/65">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Provas ---------------- */}
      <section id="provas" className="mx-auto max-w-5xl scroll-mt-6 px-4 pt-16 sm:px-6">
        <p className="text-sm font-bold tracking-widest uppercase" style={{ color: COR.rio }}>
          Próximas provas
        </p>
        <h2 className="mt-2 font-display text-4xl leading-none font-extrabold sm:text-5xl">Escolha o seu desafio.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {PROVAS.map((p, idx) => (
            <article key={p.id} className="overflow-hidden rounded-3xl bg-white ring-1 ring-black/5">
              <div
                className="flex h-28 items-end justify-between p-5 text-white"
                style={{
                  background:
                    idx === 0
                      ? `linear-gradient(135deg, ${COR.mata}, #14532D)`
                      : `linear-gradient(135deg, ${COR.rio}, ${COR.noiteClara})`,
                }}
              >
                <span className="font-display text-3xl leading-none font-extrabold">{p.nome}</span>
                {idx === 0 ? <Footprints className="h-8 w-8 opacity-60" /> : <Waves className="h-8 w-8 opacity-60" />}
              </div>
              <div className="space-y-2 p-5">
                <p className="flex items-center gap-2 text-ink/75">
                  <CalendarClock className="h-4 w-4" /> {p.data}
                </p>
                <p className="flex items-center gap-2 text-ink/75">
                  <MapPin className="h-4 w-4" /> {p.local}
                </p>
                <p className="flex items-center gap-2 text-ink/75">
                  <Users className="h-4 w-4" /> Por equipes · {moeda(GRUPO.valor)} por equipe
                </p>
                <button
                  onClick={inscrever}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-bold text-white"
                  style={{ background: COR.noite }}
                >
                  Inscrever equipe <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------------- História ---------------- */}
      <section className="mx-auto max-w-5xl px-4 pt-16 sm:px-6">
        <p className="text-sm font-bold tracking-widest uppercase" style={{ color: COR.rio }}>
          Nossa história
        </p>
        <h2 className="mt-2 font-display text-4xl leading-none font-extrabold sm:text-5xl">Quatro trilhas. Vem a quinta.</h2>
        <ol className="mt-8 grid grid-cols-5 gap-1.5 sm:gap-2">
          {HISTORIA.map((h) => (
            <li
              key={h}
              className="flex flex-col items-center rounded-2xl bg-white px-1 py-4 text-center ring-1 ring-black/5"
            >
              <span className="h-3 w-3 rounded-full" style={{ background: COR.mata }} />
              <span className="mt-2 text-xs font-semibold sm:text-sm">{h}</span>
              <span className="text-[10px] text-ink/50 sm:text-xs">feita</span>
            </li>
          ))}
          <li
            className="flex flex-col items-center rounded-2xl px-1 py-4 text-center text-white"
            style={{ background: COR.noite }}
          >
            <span className="h-3 w-3 animate-pulsa rounded-full" style={{ background: COR.ambar }} />
            <span className="mt-2 text-xs font-semibold sm:text-sm">5ª Trilha</span>
            <span className="text-[10px] text-white/60 sm:text-xs">em breve</span>
          </li>
        </ol>
      </section>

      {/* ---------------- Como funciona ---------------- */}
      <section className="mx-auto max-w-5xl px-4 pt-16 sm:px-6">
        <p className="text-sm font-bold tracking-widest uppercase" style={{ color: COR.rio }}>
          Como funciona a inscrição
        </p>
        <h2 className="mt-2 font-display text-4xl leading-none font-extrabold sm:text-5xl">Simples assim.</h2>
        <ol className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            {
              i: Users,
              t: "1. O responsável inscreve a equipe",
              d: `Escolhe a prova, coloca os próprios dados e só nome e e-mail de cada integrante. Paga ${moeda(GRUPO.valor)} uma vez.`,
            },
            {
              i: Mail,
              t: "2. Cada integrante recebe um e-mail",
              d: "Com um link e um código de 6 números para completar a inscrição.",
            },
            {
              i: FileSignature,
              t: "3. Completa os dados e assina",
              d: "CPF, nascimento e sexo, e assina o termo com o dedo. Menor de idade: o termo vai para o pai ou a mãe.",
            },
          ].map(({ i: I, t, d }) => (
            <li key={t} className="rounded-3xl bg-white p-6 ring-1 ring-black/5">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-2xl text-ink"
                style={{ background: COR.ambar }}
              >
                <I className="h-5 w-5" />
              </span>
              <p className="mt-4 font-display text-lg leading-tight font-bold">{t}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------------- Perguntas ---------------- */}
      <section className="mx-auto max-w-3xl px-4 pt-16 sm:px-6">
        <h2 className="font-display text-4xl leading-none font-extrabold">Perguntas</h2>
        <div className="mt-6 divide-y divide-black/10 border-y border-black/10">
          {FAQ.map((f) => (
            <details key={f.p} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {f.p}
                <ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
              </summary>
              <p className="mt-2 leading-relaxed text-ink/70">{f.r}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------------- Chamada final ---------------- */}
      <section className="mx-auto max-w-5xl px-4 pt-16 pb-12 sm:px-6">
        <div className="rounded-3xl p-8 text-center text-white sm:p-12" style={{ background: COR.noite }}>
          <LogoPubi className="mx-auto h-16 w-16" />
          <p className="mt-6 font-display text-3xl leading-tight font-extrabold sm:text-5xl">
            Natureza, desafio e amizade.
            <br />
            <span className="text-sky-300">Bora junto?</span>
          </p>
          <button
            onClick={inscrever}
            className="mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 text-lg font-bold text-ink"
            style={{ background: COR.ambar }}
          >
            Inscrever minha equipe <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      <footer className="border-t border-black/10 py-6 text-center text-sm text-ink/55">
        <Link href="/" className="inline-flex items-center gap-2">
          Inscrições por <Simbolo className="h-5 w-5" /> <strong className="text-ink">partimo</strong>
        </Link>
      </footer>

      {/* barra fixa no celular */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/95 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-ink/55">Por equipe</p>
            <p className="font-display text-xl leading-none font-extrabold">{moeda(GRUPO.valor)}</p>
          </div>
          <button
            onClick={inscrever}
            className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 font-bold text-white"
            style={{ background: COR.noite }}
          >
            Inscrever equipe <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
