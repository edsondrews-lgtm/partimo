import {
  ArrowRight,
  BadgePercent,
  Baby,
  Bell,
  Check,
  ChevronDown,
  CreditCard,
  FileSpreadsheet,
  Flag,
  Footprints,
  Globe,
  Hash,
  HeartPulse,
  Lock,
  Mail,
  Menu,
  MessageCircle,
  Mountain,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Ticket,
  Timer,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { Logo, Simbolo } from "@/components/Logo";
import { SlugTicker } from "@/components/SlugTicker";

const CONTATO = "mailto:contato@partimo.com.br?subject=Quero%20levar%20meu%20evento%20para%20a%20Partimo";

type Icone = ComponentType<SVGProps<SVGSVGElement>>;

/* ------------------------------------------------------------------ */
/* Cabeçalho                                                           */
/* ------------------------------------------------------------------ */

const LINKS = [
  { href: "#recursos", rotulo: "Recursos" },
  { href: "#como-funciona", rotulo: "Como funciona" },
  { href: "#cronometro", rotulo: "Cronômetro" },
  { href: "#seguranca", rotulo: "Segurança" },
  { href: "#perguntas", rotulo: "Perguntas" },
];

function Cabecalho() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#topo" aria-label="Partimo, voltar ao topo">
          <Logo tema="escuro" />
        </a>
        <nav className="hidden items-center gap-7 text-sm text-nevoa lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-areia">
              {l.rotulo}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={CONTATO}
            className="rounded-full bg-largada px-4 py-2 text-sm font-semibold text-white transition hover:bg-largada-escuro"
          >
            Quero organizar
          </a>
          <details className="group relative lg:hidden">
            <summary
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full text-areia hover:bg-white/10 [&::-webkit-details-marker]:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="h-5 w-5" />
            </summary>
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-white/10 bg-asfalto p-2 shadow-2xl">
              {LINKS.map((l) => (
                <a key={l.href} href={l.href} className="block rounded-xl px-4 py-3 text-areia hover:bg-white/5">
                  {l.rotulo}
                </a>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Celular() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]">
      {/* aparelho */}
      <div className="relative rounded-[2.6rem] border border-white/15 bg-asfalto p-2.5 shadow-[0_40px_80px_-20px_rgb(0_0_0/0.7)]">
        <div className="overflow-hidden rounded-[2.1rem] bg-areia text-ink">
          {/* barra de endereço */}
          <div className="flex items-center justify-center gap-1.5 bg-ink px-4 pt-3 pb-2 text-[11px] text-nevoa">
            <Lock className="h-3 w-3" /> partimo.com.br/<span className="text-trilha">100rumo</span>
          </div>
          {/* capa do evento */}
          <div className="relative h-32 overflow-hidden bg-gradient-to-br from-obstaculo via-largada to-[#ffb13d]">
            <svg viewBox="0 0 300 130" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path d="M0 110 L60 70 L95 92 L150 40 L205 85 L240 62 L300 98 V130 H0Z" fill="#0E1220" opacity=".35" />
              <path
                d="M10 120 C60 100 70 60 120 70 S190 110 230 60 S280 30 295 35"
                stroke="#C8F25A"
                strokeWidth="3"
                fill="none"
                strokeDasharray="6 6"
              />
            </svg>
            <span className="absolute top-3 left-3 rounded-full bg-ink/70 px-2.5 py-1 text-[10px] font-semibold text-trilha backdrop-blur">
              OCR · 13 DEZ
            </span>
            <div className="absolute bottom-3 left-3 text-white">
              <p className="font-display text-lg leading-tight font-extrabold">Desafio OCR 100 Rumo</p>
              <p className="text-[11px] opacity-90">Bom Jesus do Oeste · SC</p>
            </div>
          </div>
          {/* lote */}
          <div className="space-y-3 p-4">
            <div className="rounded-2xl bg-white p-3 shadow-sm">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold">1º lote</span>
                <span className="text-largada">87% ocupado</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-areia-2">
                <div className="h-full w-[87%] rounded-full bg-gradient-to-r from-largada to-[#ffb13d]" />
              </div>
            </div>
            {[
              { nome: "Individual", preco: "R$ 119", cor: "bg-largada" },
              { nome: "Dupla", preco: "R$ 219", cor: "bg-obstaculo" },
              { nome: "Kids", preco: "R$ 49", cor: "bg-trilha" },
            ].map((c) => (
              <div key={c.nome} className="flex items-center justify-between rounded-xl border border-areia-2 bg-white px-3 py-2.5">
                <span className="flex items-center gap-2 text-sm font-medium">
                  <span className={`h-2.5 w-2.5 rounded-full ${c.cor}`} />
                  {c.nome}
                </span>
                <span className="text-sm font-bold">{c.preco}</span>
              </div>
            ))}
            <div className="flex items-center justify-center gap-2 rounded-xl bg-ink py-3 text-sm font-semibold text-white">
              Garantir minha vaga <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>

      {/* cartões flutuantes */}
      <div className="absolute -bottom-10 -left-4 animate-flutua rounded-2xl border border-white/10 bg-asfalto/95 px-3 py-2.5 shadow-xl backdrop-blur sm:-left-16">
        <p className="flex items-center gap-2 text-xs font-semibold text-trilha">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-trilha text-ink">
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
          Pix aprovado
        </p>
        <p className="mt-0.5 text-[11px] text-nevoa">Confirmação enviada por e-mail</p>
      </div>
      <div className="absolute top-28 -right-5 animate-flutua rounded-2xl bg-white px-3 py-2.5 text-ink shadow-xl [animation-delay:-3s] sm:-right-16">
        <p className="text-[10px] font-semibold tracking-wider text-nevoa uppercase">Nº de peito</p>
        <p className="font-display text-2xl leading-none font-extrabold">128</p>
      </div>
      <div className="absolute -right-4 top-6 animate-flutua rounded-full bg-largada px-3 py-1.5 text-xs font-bold text-white shadow-xl [animation-delay:-1.5s] sm:-right-10">
        00:47:12
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-ink text-areia">
      <div className="grao absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-largada/25 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-obstaculo/25 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pt-24 lg:pb-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-nevoa">
            <span className="h-2 w-2 animate-pulsa rounded-full bg-trilha" />
            Nova plataforma · nascida numa prova de verdade
          </p>
          <h1 className="mt-6 font-display text-[2.75rem] leading-[0.95] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Sua prova
            <br />
            começa{" "}
            <span className="relative inline-block text-largada">
              aqui
              <svg
                viewBox="0 0 200 20"
                className="absolute -bottom-2 left-0 w-full"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 14 C50 4 120 4 198 12"
                  stroke="#C8F25A"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray="240"
                  className="animate-rota [animation-iteration-count:1] [animation-fill-mode:both]"
                />
              </svg>
            </span>
            .
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-nevoa">
            Inscrições, pagamentos, loja, número de peito, cronômetro e resultados de{" "}
            <strong className="font-semibold text-areia">corridas de rua, trilhas e OCR</strong>, numa só plataforma.
            Cada grupo organizador ganha a sua página.
          </p>

          <div className="mt-6 inline-flex rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-mono text-sm sm:text-base">
            <SlugTicker />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={CONTATO}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-largada px-6 py-4 font-semibold text-white shadow-[0_10px_30px_-10px_rgb(255_91_46/0.8)] transition hover:bg-largada-escuro"
            >
              Quero levar meu evento
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </a>
            <Link
              href="/trilha-cunha-pora"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-4 font-semibold text-areia transition hover:bg-white/5"
            >
              Ver exemplo de evento
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {[
              { rotulo: "Corrida de rua", icone: Footprints, cor: "text-largada" },
              { rotulo: "Trilha e trail run", icone: Mountain, cor: "text-trilha" },
              { rotulo: "OCR · corrida de obstáculos", icone: Flag, cor: "text-obstaculo" },
            ].map(({ rotulo, icone: I, cor }) => (
              <span
                key={rotulo}
                className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-sm text-areia"
              >
                <I className={`h-4 w-4 ${cor}`} />
                {rotulo}
              </span>
            ))}
          </div>
        </div>

        <Celular />
      </div>

      <div className="quadriculado h-3 text-white/10" aria-hidden="true" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Faixa rolante                                                       */
/* ------------------------------------------------------------------ */

function Faixa() {
  const itens = [
    "Pix e cartão",
    "Lotes automáticos",
    "Cupons",
    "Duplas e equipes",
    "Termo de menores",
    "Dados para o seguro",
    "Loja de camisetas",
    "Número de peito",
    "Cronômetro no celular",
    "Resultados ao vivo",
    "Planilhas Excel",
    "Painel com 2FA",
  ];
  return (
    <div className="overflow-hidden border-y border-ink/10 bg-trilha py-4 text-ink">
      <div className="flex w-max animate-marquee gap-8 font-display text-lg font-bold whitespace-nowrap">
        {[...itens, ...itens].map((t, i) => (
          <span key={i} className="flex items-center gap-8">
            {t}
            <Sparkles className="h-4 w-4" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Recursos (bento)                                                    */
/* ------------------------------------------------------------------ */

function Cartao({
  icone: I,
  titulo,
  children,
  destaque,
  className = "",
  selo,
}: {
  icone: Icone;
  titulo: string;
  children: ReactNode;
  destaque?: "largada" | "trilha" | "obstaculo" | "ink";
  className?: string;
  selo?: string;
}) {
  const estilos = {
    largada: "bg-largada text-white",
    trilha: "bg-trilha text-ink",
    obstaculo: "bg-obstaculo text-white",
    ink: "bg-ink text-areia",
  } as const;
  const base = destaque ? estilos[destaque] : "bg-white text-ink";
  const iconeFundo = destaque ? "bg-white/15" : "bg-areia";
  const texto = destaque === "ink" ? "text-nevoa" : destaque ? "opacity-90" : "text-ink/70";
  return (
    <div className={`relative rounded-3xl p-6 shadow-sm ring-1 ring-ink/5 ${base} ${className}`}>
      {selo && (
        <span className="absolute top-5 right-5 rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold tracking-wider text-trilha uppercase">
          {selo}
        </span>
      )}
      <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${iconeFundo}`}>
        <I className="h-5 w-5" />
      </span>
      <h3 className="mt-5 font-display text-xl font-bold">{titulo}</h3>
      <div className={`mt-2 text-[15px] leading-relaxed ${texto}`}>{children}</div>
    </div>
  );
}

function Recursos() {
  return (
    <section id="recursos" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <Titulo
        sobre="Tudo num lugar só"
        titulo="Do primeiro clique à medalha."
        texto="A Partimo cuida da parte chata para o organizador cuidar da prova. Veja o que já vem pronto."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Cartao icone={Globe} titulo="Uma página para cada grupo" destaque="ink" className="lg:col-span-2">
          <p>
            Cada organizador tem o seu endereço, como <strong className="text-trilha">partimo.com.br/100rumo</strong>,
            com a cara do evento: capa, regulamento, modalidades, preços do lote atual e loja. Vários eventos, vários
            organizadores, uma plataforma.
          </p>
        </Cartao>

        <Cartao icone={Users} titulo="Inscrição em etapas">
          Individual, dupla ou equipe. O atleta escolhe a categoria, preenche os dados, aceita os termos, confere e paga,
          tudo pelo celular.
        </Cartao>

        <Cartao icone={HeartPulse} titulo="Cadastro completo para o seguro">
          Nome, CPF (ou passaporte para estrangeiros), nascimento, sexo, contato de emergência, tamanho de camiseta e o
          que mais a prova pedir.
        </Cartao>

        <Cartao icone={Baby} titulo="Menores com termo" destaque="trilha">
          Atletas menores de idade só seguem com o termo de responsabilidade do responsável, aceito e guardado junto da
          inscrição.
        </Cartao>

        <Cartao icone={CreditCard} titulo="Pix e cartão" destaque="largada">
          Pagamento pelo Mercado Pago, com confirmação automática e e-mail na hora. Pedido não pago expira sozinho e a
          vaga volta para o lote.
        </Cartao>

        <Cartao icone={Ticket} titulo="Lotes que viram sozinhos">
          Defina vagas e preços por lote. Quando o 1º lote enche, o próximo entra no ar sem ninguém mexer em nada.
        </Cartao>

        <Cartao icone={BadgePercent} titulo="Cupons e listas">
          Cupons de desconto com limite de uso e listas especiais (assessorias, patrocinadores, equipe de trilha).
        </Cartao>

        <Cartao icone={ShoppingBag} titulo="Loja do evento">
          Camisetas, kits e produtos junto com a inscrição ou separados, com controle de estoque e de entrega.
        </Cartao>

        <Cartao icone={Smartphone} titulo="Área do atleta" className="lg:col-span-2">
          Cada pedido tem o seu link: status do pagamento, participantes, valores, botão de pagar e troca de dados pelo
          WhatsApp. Sem senha para lembrar.
        </Cartao>

        <Cartao icone={Hash} titulo="Número de peito">
          Numeração automática ou editada à mão, por categoria, pronta para imprimir e para o cronômetro.
        </Cartao>

        <Cartao icone={Timer} titulo="Cronômetro por postos" destaque="obstaculo">
          Largada e chegada marcadas no celular da equipe, posto por posto. Sem chip, sem equipamento caro.
        </Cartao>

        <Cartao icone={Trophy} titulo="Resultados por categoria">
          Classificação geral e por categoria, publicada quando o organizador quiser. Atletas compartilham na hora.
        </Cartao>

        <Cartao icone={FileSpreadsheet} titulo="Planilhas e relatórios">
          Exporte inscritos, camisetas, seguro e financeiro em Excel. Importe tempos de outra cronometragem.
        </Cartao>

        <Cartao icone={Mail} titulo="E-mails automáticos">
          Confirmação de inscrição, lembrete de pagamento e reenvio com um clique pelo painel.
        </Cartao>
      </div>
    </section>
  );
}

function Titulo({ sobre, titulo, texto, escuro }: { sobre: string; titulo: string; texto?: string; escuro?: boolean }) {
  return (
    <div className="max-w-2xl">
      <p className={`text-sm font-semibold tracking-widest uppercase ${escuro ? "text-trilha" : "text-largada"}`}>
        {sobre}
      </p>
      <h2 className="mt-3 font-display text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-5xl">{titulo}</h2>
      {texto && (
        <p className={`mt-4 text-lg leading-relaxed ${escuro ? "text-nevoa" : "text-ink/70"}`}>{texto}</p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Como funciona                                                       */
/* ------------------------------------------------------------------ */

function Trajeto({ titulo, cor, passos }: { titulo: string; cor: string; passos: { t: string; d: string }[] }) {
  return (
    <div className="rounded-3xl bg-asfalto p-6 sm:p-8">
      <h3 className="font-display text-2xl font-bold">{titulo}</h3>
      <ol className="relative mt-8 space-y-7">
        <span className="absolute top-2 bottom-2 left-[15px] w-[2px] border-l-2 border-dashed border-white/15" />
        {passos.map((p, i) => (
          <li key={p.t} className="relative flex gap-4">
            <span
              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-ink ${cor}`}
            >
              {i + 1}
            </span>
            <div>
              <p className="font-semibold">{p.t}</p>
              <p className="mt-1 text-sm leading-relaxed text-nevoa">{p.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ComoFunciona() {
  return (
    <section id="como-funciona" className="relative bg-ink text-areia">
      <div className="grao absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Titulo
          escuro
          sobre="Como funciona"
          titulo="Dois percursos, a mesma linha de chegada."
          texto="Simples para quem corre, completo para quem organiza."
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <Trajeto
            titulo="Para quem organiza"
            cor="bg-largada"
            passos={[
              { t: "Cria a página do grupo", d: "Escolhe o endereço, sobe a capa e escreve o regulamento." },
              { t: "Monta o evento", d: "Modalidades, categorias, lotes, preços, cupons e produtos da loja." },
              { t: "Abre as inscrições", d: "Compartilha o link e acompanha tudo em tempo real no painel." },
              { t: "Organiza o dia da prova", d: "Números de peito, lista de camisetas, kits e relatórios em Excel." },
              { t: "Cronometra e publica", d: "Equipe marca largada e chegada no celular. Resultado sai na hora." },
            ]}
          />
          <Trajeto
            titulo="Para quem corre"
            cor="bg-trilha"
            passos={[
              { t: "Encontra a prova", d: "Abre o link do grupo e vê modalidades, preços e vagas do lote." },
              { t: "Se inscreve em minutos", d: "Sozinho, em dupla ou em equipe, inclusive menores com termo." },
              { t: "Paga com Pix ou cartão", d: "Confirmação automática e e-mail com o link do pedido." },
              { t: "Acompanha o pedido", d: "Status, número de peito e troca de dados pelo WhatsApp." },
              { t: "Corre e confere o tempo", d: "Resultado por categoria publicado logo depois da chegada." },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cronômetro e resultados                                             */
/* ------------------------------------------------------------------ */

function Cronometro() {
  const linhas = [
    { pos: 1, nome: "Ana Paula M.", peito: 128, tempo: "00:47:12", cor: "bg-trilha" },
    { pos: 2, nome: "Bruna K.", peito: 54, tempo: "00:49:38", cor: "bg-white/80" },
    { pos: 3, nome: "Carla S.", peito: 203, tempo: "00:51:05", cor: "bg-largada" },
    { pos: 4, nome: "Daniela R.", peito: 77, tempo: "00:53:41", cor: "bg-white/20" },
  ];
  return (
    <section id="cronometro" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Titulo
            sobre="Dia da prova"
            titulo="Cronômetro no bolso, resultado na tela."
            texto="Cada voluntário vira um posto de cronometragem com o próprio celular. Toque no número de peito na largada e na chegada: a Partimo calcula os tempos e monta a classificação."
          />
          <ul className="mt-8 space-y-3">
            {[
              "Postos separados de largada e chegada",
              "Largada em ondas ou por atleta",
              "Correção de tempos pelo painel",
              "Classificação geral e por categoria",
              "Publicação com um clique",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-trilha">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <Link
            href="/app/resultados"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-areia transition hover:bg-asfalto"
          >
            Ver exemplo de resultados com mapa <ArrowRight className="h-5 w-5" />
          </Link>
          <a
            href="/app/cronometro#guia"
            className="mt-4 flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
          >
            Em teste: chegada lida pela câmera do celular <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="rounded-[2rem] bg-ink p-5 text-areia shadow-2xl sm:p-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold tracking-widest text-nevoa uppercase">Resultados · Individual F</p>
              <p className="mt-1 font-display text-xl font-bold">Desafio OCR 100 Rumo</p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-largada/15 px-3 py-1 text-xs font-semibold text-largada">
              <span className="h-2 w-2 animate-pulsa rounded-full bg-largada" /> ao vivo
            </span>
          </div>
          <div className="mt-6 space-y-2">
            {linhas.map((l) => (
              <div key={l.pos} className="flex items-center gap-3 rounded-2xl bg-asfalto px-4 py-3">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full font-display font-extrabold text-ink ${l.cor}`}
                >
                  {l.pos}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{l.nome}</p>
                  <p className="text-xs text-nevoa">Peito {l.peito}</p>
                </div>
                <span className="font-mono text-sm tabular-nums sm:text-base">{l.tempo}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <div className="rounded-2xl border border-white/10 p-4">
              <p className="text-xs text-nevoa">Posto</p>
              <p className="mt-1 flex items-center gap-2 font-semibold">
                <Flag className="h-4 w-4 text-trilha" /> Chegada 1
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 p-4">
              <p className="text-xs text-nevoa">Chegaram</p>
              <p className="mt-1 font-display text-2xl font-extrabold">
                142<span className="text-base text-nevoa">/198</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Números / prova de verdade                                          */
/* ------------------------------------------------------------------ */

function ProvaReal() {
  return (
    <section className="px-4 sm:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-largada px-6 py-14 text-white sm:px-12">
        <div className="quadriculado absolute top-0 right-0 h-full w-24 text-white/10" aria-hidden="true" />
        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase opacity-80">Testada no barro</p>
            <h2 className="mt-3 font-display text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-5xl">
              Nasceu organizando uma prova de OCR de verdade.
            </h2>
            <p className="mt-4 text-lg leading-relaxed opacity-90">
              A base da Partimo rodou no Desafio OCR 100 Rumo, em dezembro de 2026, em Bom Jesus do Oeste (SC): inscrições,
              pagamentos, loja, números de peito, cronômetro e resultados. Agora ela vira plataforma para qualquer
              grupo.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {[
              { n: "~200", r: "inscrições" },
              { n: "100%", r: "online, do Pix ao pódio" },
              { n: "5 min", r: "para vaga não paga voltar" },
              { n: "0", r: "planilha feita à mão" },
            ].map((x) => (
              <div key={x.r} className="rounded-2xl bg-ink/15 p-4 backdrop-blur">
                <dt className="sr-only">{x.r}</dt>
                <dd className="font-display text-3xl font-extrabold sm:text-4xl">{x.n}</dd>
                <dd className="mt-1 text-sm opacity-90">{x.r}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Segurança                                                           */
/* ------------------------------------------------------------------ */

function Seguranca() {
  const itens: { icone: Icone; t: string; d: string }[] = [
    { icone: ShieldCheck, t: "LGPD de verdade", d: "CPF mascarado nas telas, dados só com quem precisa e auditoria sem dados pessoais." },
    { icone: Lock, t: "Painel com 2FA", d: "Acesso do organizador com senha e código do autenticador. Cada grupo só vê o que é seu." },
    { icone: Zap, t: "Rápido no 4G", d: "Feito para o celular, leve até no sinal fraco da beira da trilha." },
    { icone: QrCode, t: "Pagamento seguro", d: "O cartão nunca passa pela Partimo: tudo acontece no ambiente do meio de pagamento." },
  ];
  return (
    <section id="seguranca" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <Titulo
        sobre="Segurança"
        titulo="Dados de atleta são coisa séria."
        texto="Seguro, documentos, menores de idade, pagamentos. A Partimo foi desenhada com cuidado desde o primeiro dia."
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {itens.map(({ icone: I, t, d }) => (
          <div key={t} className="rounded-3xl border border-ink/10 p-6">
            <I className="h-6 w-6 text-largada" />
            <h3 className="mt-4 font-display text-lg font-bold">{t}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Próximos passos                                                     */
/* ------------------------------------------------------------------ */

function EmBreve() {
  const itens: { icone: Icone; t: string }[] = [
    { icone: CreditCard, t: "Stripe e outros meios de pagamento" },
    { icone: QrCode, t: "Check-in e retirada de kit por QR Code" },
    { icone: Trophy, t: "Certificado de participação para baixar" },
    { icone: Flag, t: "Circuitos e ranking entre etapas" },
    { icone: Bell, t: "Avisos por WhatsApp" },
    { icone: MessageCircle, t: "Lista de espera quando o lote esgota" },
  ];
  return (
    <section className="bg-areia-2/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <Titulo sobre="Na pista de testes" titulo="O que vem por aí." />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {itens.map(({ icone: I, t }) => (
            <div key={t} className="flex items-center gap-4 rounded-2xl bg-white px-5 py-4 ring-1 ring-ink/5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-obstaculo/10 text-obstaculo">
                <I className="h-5 w-5" />
              </span>
              <span className="font-medium">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Perguntas                                                           */
/* ------------------------------------------------------------------ */

function Perguntas() {
  const faq = [
    {
      p: "Quem pode usar a Partimo?",
      r: "Qualquer grupo, assessoria, prefeitura ou empresa que organize corridas de rua, trilhas, trail run ou provas de obstáculos (OCR). Cada um tem a sua página e o seu painel.",
    },
    {
      p: "Quanto custa?",
      r: "Estamos definindo os planos com os primeiros organizadores. A ideia é uma taxa pequena por inscrição, sem mensalidade, para caber no bolso de eventos pequenos também.",
    },
    {
      p: "O dinheiro das inscrições cai onde?",
      r: "Na conta do organizador no meio de pagamento (hoje Mercado Pago). A Partimo não segura o dinheiro do evento.",
    },
    {
      p: "Preciso de chip para cronometrar?",
      r: "Não. O cronômetro funciona no celular da equipe, por postos de largada e chegada. Se o evento já tem cronometragem, dá para importar os tempos por planilha.",
    },
    {
      p: "E atletas de fora do Brasil?",
      r: "Também. A inscrição aceita passaporte ou documento estrangeiro no lugar do CPF.",
    },
  ];
  return (
    <section id="perguntas" className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:py-28">
      <Titulo sobre="Perguntas" titulo="Antes da largada." />
      <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
        {faq.map((f) => (
          <details key={f.p} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold [&::-webkit-details-marker]:hidden">
              {f.p}
              <ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
            </summary>
            <p className="mt-3 leading-relaxed text-ink/70">{f.r}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Chamada final e rodapé                                              */
/* ------------------------------------------------------------------ */

function Chamada() {
  return (
    <section id="contato" className="relative overflow-hidden bg-ink text-areia">
      <div className="quadriculado h-3 text-white/10" aria-hidden="true" />
      <div className="grao absolute inset-0" aria-hidden="true" />
      <div
        className="absolute top-1/2 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-largada/20 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <Simbolo className="mx-auto h-16 w-16" />
        <h2 className="mt-8 font-display text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl">
          Bora? <span className="text-largada">Partimo.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-nevoa">
          Estamos chamando os primeiros organizadores para montar a plataforma junto com a gente. Seu evento pode ser o
          próximo.
        </p>
        <a
          href={CONTATO}
          className="group mt-10 inline-flex items-center gap-2 rounded-full bg-trilha px-7 py-4 font-semibold text-ink transition hover:brightness-95"
        >
          Quero levar meu evento
          <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}

function Rodape() {
  return (
    <footer className="bg-ink text-nevoa">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-white/10 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Logo tema="escuro" />
        <p className="text-sm">Inscrições, pagamentos e resultados para corridas de rua, trilhas e OCR.</p>
        <p className="text-sm">© {2026} Partimo</p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Cabecalho />
      <main>
        <Hero />
        <Faixa />
        <Recursos />
        <ComoFunciona />
        <Cronometro />
        <ProvaReal />
        <Seguranca />
        <EmBreve />
        <Perguntas />
        <Chamada />
      </main>
      <Rodape />
    </>
  );
}
