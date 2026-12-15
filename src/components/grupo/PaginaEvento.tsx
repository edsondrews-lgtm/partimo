"use client";

import { Anton } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ChevronLeft, ChevronRight, Flag, MapPin, Users, Wallet } from "lucide-react";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { CadastroEquipe, type Prova } from "@/components/inscricao/CadastroEquipe";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });

/**
 * Modelo de página de evento/grupo, no estilo do site do Desafio OCR 100 Rumo:
 * fundo preto, títulos condensados em caixa alta, uma cor de destaque,
 * capa com fotos em carrossel, faixa de informações e cartões escuros.
 * Cada grupo só muda os dados abaixo.
 */
export type DadosEvento = {
  nome: string;
  /** título da capa; a última palavra fica na cor de destaque */
  titulo: string;
  cor: string;
  /** texto sobre a cor (preto ou branco) */
  corTexto?: string;
  instagram: string;
  data: string;
  local: string;
  formato: string;
  /** fotos da capa (carrossel). Sem fotos, a capa usa fundo escuro. */
  fotos: string[];
  sobre: string;
  provas: (Prova & { descricao: string })[];
  valorEquipe: number;
  perguntas: { p: string; r: string }[];
};

const moeda = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function Destaque({ texto }: { texto: string }) {
  const partes = texto.trim().split(" ");
  const ultima = partes.pop();
  return (
    <>
      {partes.join(" ")} <span className="text-[var(--cor)]">{ultima}</span>
    </>
  );
}

function Carrossel({ fotos }: { fotos: string[] }) {
  const [i, setI] = useState(0);
  const ir = useCallback((d: number) => setI((x) => (x + d + fotos.length) % fotos.length), [fotos.length]);
  useEffect(() => {
    if (fotos.length < 2) return;
    const t = setInterval(() => ir(1), 5000);
    return () => clearInterval(t);
  }, [fotos.length, ir]);

  if (!fotos.length) {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_80%_20%,color-mix(in_srgb,var(--cor)_25%,transparent),transparent_70%)]" />
    );
  }
  return (
    <>
      {fotos.map((f, k) => (
        <Image
          key={f}
          src={f}
          alt=""
          fill
          priority={k === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      {fotos.length > 1 && (
        <>
          <button
            onClick={() => ir(-1)}
            aria-label="Foto anterior"
            className="absolute top-1/2 left-3 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white sm:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => ir(1)}
            aria-label="Próxima foto"
            className="absolute top-1/2 right-3 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white sm:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {fotos.map((f, k) => (
              <button
                key={f}
                onClick={() => setI(k)}
                aria-label={`Foto ${k + 1}`}
                className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-[var(--cor)]" : "w-2 bg-white/50"}`}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
}

export function PaginaEvento({ dados }: { dados: DadosEvento }) {
  const [modo, setModo] = useState<"info" | "cadastro">("info");
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [modo]);

  const corTexto = dados.corTexto ?? "#000";
  const estiloCor = { "--cor": dados.cor, "--cor-texto": corTexto } as CSSProperties;

  if (modo === "cadastro") {
    const Logo = ({ className }: { className?: string }) => (
      <span
        className={`flex items-center justify-center rounded-xl font-[family-name:var(--font-anton)] text-sm ${className} ${anton.variable}`}
        style={{ background: dados.cor, color: corTexto }}
      >
        {dados.nome
          .split(" ")
          .map((p) => p[0])
          .join("")
          .slice(0, 3)
          .toUpperCase()}
      </span>
    );
    return (
      <CadastroEquipe
        grupo={{ nome: dados.nome, cidade: `${dados.data} · ${dados.local}` }}
        provas={dados.provas}
        Logo={Logo}
        corCabecalho="bg-[#0a0a0a]"
        valorEquipe={dados.valorEquipe}
        onVoltar={() => setModo("info")}
      />
    );
  }

  const inscrever = () => setModo("cadastro");
  const botao =
    "inline-flex items-center justify-center rounded-md bg-[var(--cor)] px-6 py-3.5 font-[family-name:var(--font-anton)] text-lg tracking-wide text-[var(--cor-texto)] uppercase shadow-[0_4px_0_rgb(0_0_0/0.5)] transition hover:brightness-110 active:translate-y-0.5 active:shadow-none";
  const titulo = "font-[family-name:var(--font-anton)] uppercase tracking-wide";

  return (
    <div className={`${anton.variable} min-h-screen bg-[#0a0a0a] pb-20 text-[#F5F3EE] lg:pb-0`} style={estiloCor}>
      {/* Cabeçalho */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/85 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <span className={`${titulo} text-lg leading-none`}>
            <Destaque texto={dados.nome} />
          </span>
          <nav className="hidden gap-7 text-sm text-white/80 md:flex">
            <a href="#evento">O evento</a>
            <a href="#provas">Provas</a>
            <a href="#como-funciona">Como funciona</a>
            <a href="#perguntas">Perguntas</a>
          </nav>
          <button onClick={inscrever} className={`${botao} px-4 py-2 text-sm`}>
            Inscrever
          </button>
        </div>
      </header>

      {/* Capa */}
      <section className="relative flex min-h-[86svh] items-end overflow-hidden bg-black pt-14">
        <Carrossel fotos={dados.fotos} />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/40 to-black/30" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16">
          <h1 className={`${titulo} text-5xl leading-[0.95] sm:text-7xl`}>
            <Destaque texto={dados.titulo} />
          </h1>
          <div className="mt-4 flex flex-col gap-2 text-white/90 sm:flex-row sm:gap-6">
            <span className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-[var(--cor)]" /> {dados.data}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[var(--cor)]" /> {dados.local}
            </span>
          </div>
          <button onClick={inscrever} className={`${botao} mt-7`}>
            Inscrever minha equipe
          </button>
        </div>
      </section>

      {/* Faixa de informações */}
      <section id="evento" className="border-y border-white/10 bg-[#161616]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
          {[
            { i: CalendarDays, r: "Data", v: dados.data },
            { i: MapPin, r: "Local", v: dados.local },
            { i: Flag, r: "Formato", v: dados.formato },
            { i: Wallet, r: "Inscrição", v: `${moeda(dados.valorEquipe)} por equipe` },
          ].map(({ i: I, r, v }, k) => (
            <div
              key={r}
              className={`px-4 py-5 ${k % 2 === 0 ? "border-r" : ""} ${k < 2 ? "border-b lg:border-b-0" : ""} border-white/10 lg:border-r`}
            >
              <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[var(--cor)] uppercase">
                <I className="h-4 w-4" /> {r}
              </p>
              <p className="mt-1.5 font-medium">{v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Provas */}
      <section id="provas" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16">
        <h2 className={`${titulo} text-4xl sm:text-5xl`}>
          {dados.provas.length > 1 ? (
            <Destaque texto="Escolha sua prova" />
          ) : (
            <Destaque texto="A prova" />
          )}
        </h2>
        <p className="mt-2 max-w-2xl text-white/70">{dados.sobre}</p>
        <div className={`mt-8 grid gap-4 ${dados.provas.length > 1 ? "md:grid-cols-2" : ""}`}>
          {dados.provas.map((p) => (
            <article
              key={p.id}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className={`${titulo} text-3xl`}>{p.nome}</h3>
                <Users className="h-6 w-6 shrink-0 text-[var(--cor)]" />
              </div>
              <p className="mt-2 text-white/70">{p.descricao}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                  <p className="text-xs font-bold tracking-wider text-white/50 uppercase">Data</p>
                  <p className={`${titulo} mt-1 text-2xl`}>{p.data}</p>
                </div>
                <div className="rounded-xl border-2 border-[var(--cor)] bg-black/40 p-4">
                  <p className="text-xs font-bold tracking-wider text-[var(--cor)] uppercase">Por equipe</p>
                  <p className={`${titulo} mt-1 text-2xl`}>{moeda(dados.valorEquipe)}</p>
                </div>
              </div>
              <button onClick={inscrever} className={`${botao} mt-5 w-full`}>
                Inscrever equipe
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="relative scroll-mt-16 py-20">
        <div className="absolute inset-0 -skew-y-3 bg-[var(--cor)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4">
          <h2 className={`${titulo} text-4xl text-[var(--cor-texto)] sm:text-5xl`}>Como funciona</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Inscreva", "O responsável coloca os dados dele e o nome e o e-mail de cada integrante."],
              ["Pague", `${moeda(dados.valorEquipe)} por equipe, com Pix ou cartão, uma vez só.`],
              ["E-mail", "Cada integrante recebe um link com código de 6 números."],
              ["Assine", "Completa CPF e nascimento e assina o termo com o dedo. Menor: assina o pai ou a mãe."],
            ].map(([t, d], k) => (
              <div key={t} className="rounded-xl bg-black p-5">
                <p className={`${titulo} text-5xl text-[var(--cor)]`}>0{k + 1}</p>
                <p className={`${titulo} mt-2 text-xl`}>{t}</p>
                <p className="mt-1 text-sm text-white/75">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perguntas */}
      <section id="perguntas" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16">
        <h2 className={`${titulo} text-4xl sm:text-5xl`}>
          <Destaque texto="Perguntas frequentes" />
        </h2>
        <div className="mt-8 space-y-2">
          {dados.perguntas.map((f) => (
            <details key={f.p} className="group rounded-xl border border-white/10 bg-[#161616] px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {f.p}
                <span className="text-2xl leading-none text-[var(--cor)] transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-white/70">{f.r}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Chamada final */}
      <section className="border-t border-white/10 bg-black">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className={`${titulo} text-4xl sm:text-5xl`}>
              <Destaque texto="Bora pra trilha" />
            </h2>
            <p className="mt-1 text-white/70">Junte sua equipe e garanta a vaga.</p>
          </div>
          <button onClick={inscrever} className={botao}>
            Inscrever minha equipe
          </button>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-white/50">
          <a href={`https://www.instagram.com/${dados.instagram}/`} target="_blank" rel="noopener noreferrer">
            @{dados.instagram}
          </a>
          <Link href="/">Inscrições pela Partimo</Link>
        </div>
      </footer>

      {/* Barra fixa no celular */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/95 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <div>
            <p className="text-xs text-white/50">Por equipe</p>
            <p className={`${titulo} text-xl`}>{moeda(dados.valorEquipe)}</p>
          </div>
          <button onClick={inscrever} className={`${botao} px-5 py-3 text-base`}>
            Inscrever equipe
          </button>
        </div>
      </div>
    </div>
  );
}
