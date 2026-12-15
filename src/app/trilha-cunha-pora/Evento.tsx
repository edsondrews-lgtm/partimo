"use client";

import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  FileSignature,
  HandHeart,
  Mail,
  MapPin,
  Megaphone,
  Mountain,
  Trees,
  TrendingUp,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type ComponentType, type SVGProps } from "react";
import { Simbolo } from "@/components/Logo";
import { CadastroEquipe, type Prova } from "@/components/inscricao/CadastroEquipe";

/* ================================================================== */
/* Dados do evento                                                    */
/* ================================================================== */

const EVENTO = {
  nome: "Trilha Rústica Cunha Porã",
  data: "24/01/2027",
  dataLonga: "Domingo, 24 de janeiro de 2027",
  iso: "2027-01-24T07:00:00-03:00",
  cidade: "Cunha Porã · SC",
  instagram: "trilhacunhapora",
  valor: 1000,
};

const PROVA: Prova = {
  id: "cunha-pora-2027",
  nome: EVENTO.nome,
  data: EVENTO.data,
  dia: "24",
  mes: "JAN",
  distancia: "Por equipes",
  local: "Cunha Porã · SC",
};

const moeda = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/* Paleta do evento: mata, madeira, sol e vermelho do cartaz */
const COR = {
  mata: "#0F2E1B",
  mataClara: "#1F4D2C",
  madeira: "#7A4A21",
  madeiraClara: "#A0662F",
  sol: "#FFD21F",
  vermelho: "#E3262B",
};

/* ================================================================== */
/* Logo do evento (arte própria)                                      */
/* ================================================================== */

export function LogoCunhaPora({ className = "h-14 w-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill={COR.mata} stroke={COR.sol} strokeWidth="2" />
      {/* sol nascendo */}
      <g stroke={COR.sol} strokeWidth="2" strokeLinecap="round">
        <path d="M32 12v-5M22 15l-3-4M42 15l3-4M15 22l-4-2M49 22l4-2" />
      </g>
      <circle cx="32" cy="27" r="9" fill={COR.sol} />
      {/* montanhas */}
      <path d="M4 44 L20 26 L29 36 L38 24 L60 44 Z" fill={COR.mataClara} />
      <path d="M20 26 L24 31 L21 31 L18 34 L16 31Z M38 24 L43 30 L40 30 L37 33 L34 29Z" fill="#E8F5E9" opacity=".85" />
      {/* tábua de madeira */}
      <path d="M8 42 H56 L54 54 H10 Z" fill={COR.madeira} />
      <path d="M12 46 H52 M14 50 H48" stroke={COR.madeiraClara} strokeWidth="1" />
      <text
        x="32"
        y="51.5"
        textAnchor="middle"
        fontSize="8"
        fontWeight="900"
        fill={COR.sol}
        fontFamily="system-ui, sans-serif"
        letterSpacing=".5"
      >
        CUNHA PORÃ
      </text>
    </svg>
  );
}

/* ================================================================== */
/* Peças                                                              */
/* ================================================================== */

function Contagem() {
  const [dias, setDias] = useState<number | null>(null);
  useEffect(() => {
    const calcular = () =>
      setDias(Math.max(0, Math.ceil((new Date(EVENTO.iso).getTime() - Date.now()) / 86_400_000)));
    calcular();
    const t = setInterval(calcular, 60_000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="inline-flex items-center gap-3 rounded-2xl bg-black/30 px-4 py-3 backdrop-blur">
      <span className="font-display text-4xl leading-none font-extrabold tabular-nums" style={{ color: COR.sol }}>
        {dias ?? "--"}
      </span>
      <span className="text-sm leading-tight text-white/85">
        dias para
        <br />a largada
      </span>
    </div>
  );
}

function Tabua({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`relative inline-block rounded-md px-4 py-1.5 shadow-[0_6px_0_rgb(0_0_0/0.35)] ${className}`}
      style={{
        background: `repeating-linear-gradient(0deg, ${COR.madeira} 0 6px, ${COR.madeiraClara} 6px 7px, ${COR.madeira} 7px 13px)`,
      }}
    >
      {children}
    </span>
  );
}

function CenarioHero() {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="cp-sol" cx="78%" cy="30%" r="60%">
          <stop offset="0" stopColor="#FFE680" />
          <stop offset="0.25" stopColor="#F59E0B" stopOpacity=".9" />
          <stop offset="0.6" stopColor="#B45309" stopOpacity=".35" />
          <stop offset="1" stopColor={COR.mata} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#cp-sol)" />
      <g stroke="#FFE680" strokeOpacity=".25" strokeWidth="3">
        {Array.from({ length: 12 }).map((_, i) => {
          const a = ((i + 0.5) / 12) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={312 + Math.cos(a) * 30}
              y1={90 + Math.sin(a) * 30}
              x2={312 + Math.cos(a) * 140}
              y2={90 + Math.sin(a) * 140}
            />
          );
        })}
      </g>
      <circle cx="312" cy="90" r="26" fill="#FFF3B0" />
      <path d="M0 210 L60 150 L110 190 L170 120 L240 185 L300 140 L400 200 V300 H0Z" fill="#2E5A36" opacity=".8" />
      <path d="M0 240 L80 190 L150 230 L230 175 L320 225 L400 195 V300 H0Z" fill={COR.mataClara} />
      <path d="M0 270 L90 235 L200 262 L300 230 L400 255 V300 H0Z" fill={COR.mata} />
      <path
        d="M30 300 C80 270 120 285 170 262 S260 240 300 228"
        stroke={COR.sol}
        strokeWidth="3"
        strokeDasharray="6 7"
        fill="none"
        strokeLinecap="round"
        opacity=".8"
      />
    </svg>
  );
}

type Icone = ComponentType<SVGProps<SVGSVGElement>>;

const PILARES: { t: string; i: Icone }[] = [
  { t: "Aventura", i: Mountain },
  { t: "Superação", i: TrendingUp },
  { t: "Natureza", i: Trees },
  { t: "União e confraternização", i: HandHeart },
];

const FAQ = [
  {
    p: "Quantas pessoas podem ter na equipe?",
    r: "Na demonstração, de 3 a 10 pessoas contando com o responsável. A organização vai confirmar o número oficial.",
  },
  {
    p: "O valor é por pessoa?",
    r: `Não. São ${moeda(EVENTO.valor)} por equipe inteira, pagos uma vez só pelo responsável, com Pix ou cartão.`,
  },
  {
    p: "Os integrantes precisam pagar alguma coisa?",
    r: "Não. Eles só recebem um e-mail com um código, completam CPF, nascimento e sexo e assinam o termo com o dedo.",
  },
  {
    p: "Menor de idade pode participar?",
    r: "Pode, com autorização. O termo vai para o e-mail do pai ou da mãe, que assina pelo celular.",
  },
  {
    p: "Qual é o percurso e o que vem no kit?",
    r: "Percurso, distância, horário de largada e kit serão divulgados pela organização no Instagram @trilhacunhapora.",
  },
];

/* ================================================================== */
/* Página                                                             */
/* ================================================================== */

export function EventoCunhaPora() {
  const [modo, setModo] = useState<"info" | "cadastro">("info");

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [modo]);

  if (modo === "cadastro") {
    return (
      <CadastroEquipe
        grupo={{ nome: EVENTO.nome, cidade: `${EVENTO.data} · Cunha Porã` }}
        provas={[PROVA]}
        Logo={LogoCunhaPora}
        corCabecalho="bg-[#0F2E1B]"
        valorEquipe={EVENTO.valor}
        onVoltar={() => setModo("info")}
      />
    );
  }

  const inscrever = () => setModo("cadastro");

  return (
    <div className="min-h-screen bg-[#F7F2E8] pb-24 text-ink lg:pb-0">
      <div className="bg-ink px-4 py-2 text-center text-xs text-nevoa">
        <span className="font-semibold text-trilha">Demonstração.</span> Nada é salvo nem cobrado.
      </div>

      {/* ---------------- Hero ---------------- */}
      <header className="relative overflow-hidden text-white" style={{ background: COR.mata }}>
        <CenarioHero />
        <div className="relative mx-auto max-w-5xl px-4 pt-6 pb-16 sm:px-6 lg:pt-10 lg:pb-24">
          <div className="flex items-center justify-between">
            <LogoCunhaPora className="h-14 w-14 drop-shadow-lg sm:h-16 sm:w-16" />
            <span
              className="inline-flex rotate-[-4deg] items-center gap-2 rounded-lg px-3 py-2 font-display text-sm font-extrabold tracking-wide uppercase shadow-lg sm:text-base"
              style={{ background: COR.vermelho }}
            >
              <Megaphone className="h-4 w-4" /> Está chegando!
            </span>
          </div>

          <h1 className="mt-10 font-display leading-[0.85] font-extrabold uppercase italic drop-shadow-[0_4px_0_rgb(0_0_0/0.45)]">
            <span className="block text-6xl sm:text-8xl">Trilha</span>
            <span className="block text-6xl sm:text-8xl" style={{ color: COR.sol }}>
              Rústica
            </span>
          </h1>
          <Tabua className="mt-4 -rotate-2">
            <span className="font-display text-2xl font-extrabold tracking-wide uppercase sm:text-4xl">Cunha Porã</span>
          </Tabua>

          <p className="mt-8 max-w-md font-display text-2xl leading-tight font-bold uppercase sm:text-3xl">
            Traga a sua <span style={{ color: COR.sol }}>equipe</span> e venha para mais um desafio!
          </p>

          <div className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-2 backdrop-blur">
              <CalendarDays className="h-4 w-4" style={{ color: COR.sol }} /> {EVENTO.data}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-2 backdrop-blur">
              <MapPin className="h-4 w-4" style={{ color: COR.sol }} /> {EVENTO.cidade}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-2 backdrop-blur">
              <Users className="h-4 w-4" style={{ color: COR.sol }} /> Por equipes
            </span>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              onClick={inscrever}
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-lg font-extrabold text-ink shadow-[0_6px_0_rgb(0_0_0/0.35)] transition active:translate-y-1 active:shadow-none"
              style={{ background: COR.sol }}
            >
              Inscrever minha equipe <ArrowRight className="h-5 w-5" />
            </button>
            <Contagem />
          </div>
        </div>
      </header>

      {/* ---------------- Pilares ---------------- */}
      <section className="mx-auto -mt-8 max-w-5xl px-4 sm:px-6">
        <div className="relative grid grid-cols-2 gap-2 rounded-3xl bg-white p-2 shadow-xl ring-1 ring-black/5 sm:grid-cols-4">
          {PILARES.map(({ t, i: I }) => (
            <div key={t} className="flex flex-col items-center gap-2 rounded-2xl bg-[#F7F2E8] px-2 py-4 text-center">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-full text-white"
                style={{ background: COR.mataClara }}
              >
                <I className="h-5 w-5" />
              </span>
              <span className="text-sm leading-tight font-bold">{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Sobre ---------------- */}
      <section className="mx-auto max-w-5xl px-4 pt-16 sm:px-6">
        <p className="text-sm font-bold tracking-widest uppercase" style={{ color: COR.vermelho }}>
          Sobre a prova
        </p>
        <h2 className="mt-2 font-display text-4xl leading-none font-extrabold sm:text-5xl">
          Uma equipe. Um desafio. Uma grande aventura!
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/75">
          A proposta é reunir equipes, desafiar limites e viver mais uma experiência de aventura, superação e
          confraternização. Chame sua equipe, reúna seus guerreiros e venha para esse desafio no interior de Cunha Porã.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <Info icone={CalendarDays} rotulo="Quando" valor={EVENTO.dataLonga} />
          <Info icone={MapPin} rotulo="Onde" valor="Cunha Porã · Santa Catarina" />
          <Info icone={Users} rotulo="Formato" valor="Trilha rústica por equipes" />
        </div>
      </section>

      {/* ---------------- Valor ---------------- */}
      <section className="mx-auto max-w-5xl px-4 pt-16 sm:px-6">
        <div
          className="relative overflow-hidden rounded-3xl p-6 text-white sm:p-10"
          style={{ background: `linear-gradient(135deg, ${COR.mata}, ${COR.mataClara})` }}
        >
          <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-sm font-bold tracking-widest uppercase" style={{ color: COR.sol }}>
                Inscrição
              </p>
              <p className="mt-2 font-display text-5xl font-extrabold sm:text-6xl">{moeda(EVENTO.valor)}</p>
              <p className="mt-1 text-lg text-white/85">por equipe, não por pessoa</p>
              <ul className="mt-5 space-y-2 text-white/90">
                <li>✔ Um pagamento só, feito pelo responsável</li>
                <li>✔ Pix ou cartão, com confirmação na hora</li>
                <li>✔ Integrantes não pagam nada, só completam o cadastro</li>
              </ul>
            </div>
            <button
              onClick={inscrever}
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-lg font-extrabold text-ink"
              style={{ background: COR.sol }}
            >
              Inscrever equipe <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ---------------- Como funciona ---------------- */}
      <section className="mx-auto max-w-5xl px-4 pt-16 sm:px-6">
        <p className="text-sm font-bold tracking-widest uppercase" style={{ color: COR.vermelho }}>
          Como funciona a inscrição
        </p>
        <h2 className="mt-2 font-display text-4xl leading-none font-extrabold sm:text-5xl">Simples assim.</h2>
        <ol className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            {
              i: Users,
              t: "1. O responsável inscreve a equipe",
              d: "Coloca o nome da equipe, os próprios dados e só o nome e o e-mail de cada integrante. Paga uma vez.",
            },
            {
              i: Mail,
              t: "2. Cada integrante recebe um e-mail",
              d: "Com um link e um código de 6 números. Nada de WhatsApp: tudo fica registrado no e-mail.",
            },
            {
              i: FileSignature,
              t: "3. Completa os dados e assina",
              d: "CPF, nascimento e sexo, e assina o termo com o dedo. Menor de idade: o termo vai para o pai ou a mãe.",
            },
          ].map(({ i: I, t, d }) => (
            <li key={t} className="rounded-3xl bg-white p-6 ring-1 ring-black/5">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-2xl"
                style={{ background: COR.sol }}
              >
                <I className="h-5 w-5" />
              </span>
              <p className="mt-4 font-display text-lg leading-tight font-bold">{t}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 rounded-2xl bg-white/70 p-4 text-sm text-ink/70 ring-1 ring-black/5">
          O responsável acompanha num painel quem já completou e quem falta, e pode reenviar o e-mail com um toque.
        </p>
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
      <section className="mx-auto max-w-5xl px-4 pt-16 pb-12 text-center sm:px-6">
        <p className="font-display text-4xl leading-none font-extrabold uppercase italic sm:text-6xl">
          É guerra!
          <br />
          <span style={{ color: COR.vermelho }}>Venha viver essa emoção.</span>
        </p>
        <button
          onClick={inscrever}
          className="mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 text-lg font-extrabold text-white"
          style={{ background: COR.vermelho }}
        >
          Inscrever minha equipe <ArrowRight className="h-5 w-5" />
        </button>
        <a
          href={`https://www.instagram.com/${EVENTO.instagram}/`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex items-center justify-center gap-2 font-semibold text-ink/70"
        >
          <IconeInstagram /> @{EVENTO.instagram}
        </a>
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
            <p className="font-display text-xl leading-none font-extrabold">{moeda(EVENTO.valor)}</p>
          </div>
          <button
            onClick={inscrever}
            className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 font-extrabold text-ink"
            style={{ background: COR.sol }}
          >
            Inscrever equipe <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Info({ icone: I, rotulo, valor }: { icone: Icone; rotulo: string; valor: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-black/5">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
        style={{ background: COR.madeira }}
      >
        <I className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-bold tracking-wide text-ink/50 uppercase">{rotulo}</p>
        <p className="font-semibold">{valor}</p>
      </div>
    </div>
  );
}

function IconeInstagram() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
