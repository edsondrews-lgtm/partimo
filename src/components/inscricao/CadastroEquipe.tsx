"use client";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CircleAlert,
  Clock,
  Eraser,
  FileSignature,
  Mail,
  MapPin,
  Plus,
  RotateCw,
  Trash2,
  UserRound,
  Users,
} from "lucide-react";
import Link from "next/link";
import { createContext, useContext, useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { Simbolo } from "@/components/Logo";

/* ================================================================== */
/* Dados de exemplo (nada é salvo em banco nesta demonstração)        */
/* ================================================================== */

export type Prova = {
  id: string;
  nome: string;
  data: string;
  dia: string;
  mes: string;
  distancia: string;
  local: string;
};

export type ConfigEvento = {
  grupo: { nome: string; cidade: string };
  provas: Prova[];
  Logo: ComponentType<{ className?: string }>;
  /** classes do fundo do cabeçalho */
  corCabecalho?: string;
  valorEquipe?: number;
  /** integrantes além do responsável */
  maxMembros?: number;
  /** quando existe, mostra "Informações do evento" para voltar */
  onVoltar?: () => void;
};

const MIN_MEMBROS = 2; // além do responsável

const Ctx = createContext<Required<Omit<ConfigEvento, "onVoltar">> & { onVoltar?: () => void }>(null!);
const useEvento = () => useContext(Ctx);

const moeda = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/* ================================================================== */
/* Tipos e utilidades                                                 */
/* ================================================================== */

type Status = "aguardando" | "dados" | "assinado";

type Membro = {
  id: string;
  nome: string;
  email: string;
  codigo: string;
  status: Status;
  cpf?: string;
  nascimento?: string;
  sexo?: string;
  emailResponsavelLegal?: string;
  enviadoEm: string;
};

type Responsavel = {
  nome: string;
  cpf: string;
  nascimento: string;
  sexo: string;
  email: string;
  telefone: string;
};

const vazioResp: Responsavel = { nome: "", cpf: "", nascimento: "", sexo: "", email: "", telefone: "" };

function mascaraCpf(v: string) {
  return v
    .replace(/\D/g, "")
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function mascaraTelefone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function cpfValido(v: string) {
  const d = v.replace(/\D/g, "");
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
  const calc = (n: number) => {
    let s = 0;
    for (let i = 0; i < n; i++) s += Number(d[i]) * (n + 1 - i);
    const r = (s * 10) % 11;
    return r === 10 ? 0 : r;
  };
  return calc(9) === Number(d[9]) && calc(10) === Number(d[10]);
}

const emailValido = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

function idade(nascimento: string) {
  if (!nascimento) return null;
  const n = new Date(nascimento + "T00:00:00");
  const h = new Date();
  let i = h.getFullYear() - n.getFullYear();
  const m = h.getMonth() - n.getMonth();
  if (m < 0 || (m === 0 && h.getDate() < n.getDate())) i--;
  return i;
}

const novoCodigo = () => String(Math.floor(100000 + Math.random() * 900000));
const agora = () => new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

/* ================================================================== */
/* Peças visuais                                                      */
/* ================================================================== */

export function LogoTrilheiros({ className = "h-14 w-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#14532D" />
      <circle cx="44" cy="20" r="6" fill="#FACC15" />
      <path d="M4 46 L22 24 L32 36 L40 28 L60 46 Q56 56 32 60 Q8 56 4 46Z" fill="#22C55E" />
      <path d="M22 24 L27 30 L24 30 L29 36 L16 36 L21 30 L18 30Z" fill="#F0FDF4" opacity=".9" />
      <path
        d="M10 52 C20 46 26 50 32 46 S46 40 54 44"
        stroke="#FACC15"
        strokeWidth="2.5"
        fill="none"
        strokeDasharray="3 3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Campo({
  rotulo,
  ajuda,
  erro,
  children,
  grupo,
}: {
  rotulo: string;
  ajuda?: string;
  erro?: string;
  children: ReactNode;
  /** true quando o conteúdo são botões (não um campo de texto) */
  grupo?: boolean;
}) {
  const Tag = grupo ? "div" : "label";
  return (
    <Tag className="block" role={grupo ? "group" : undefined} aria-label={grupo ? rotulo : undefined}>
      <span className="text-sm font-semibold text-ink">{rotulo}</span>
      <div className="mt-1.5">{children}</div>
      {erro ? (
        <span className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600">
          <CircleAlert className="h-4 w-4" /> {erro}
        </span>
      ) : (
        ajuda && <span className="mt-1.5 block text-sm text-ink/55">{ajuda}</span>
      )}
    </Tag>
  );
}

const estiloInput =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3.5 text-base text-ink outline-none transition placeholder:text-ink/35 focus:border-largada focus:ring-4 focus:ring-largada/15";

function Botao({
  children,
  onClick,
  variante = "principal",
  disabled,
  type = "button",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  variante?: "principal" | "secundario" | "verde";
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}) {
  const v = {
    principal: "bg-largada text-white hover:bg-largada-escuro disabled:bg-ink/20",
    verde: "bg-green-700 text-white hover:bg-green-800 disabled:bg-ink/20",
    secundario: "border border-ink/15 bg-white text-ink hover:bg-areia",
  }[variante];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition disabled:cursor-not-allowed ${v} ${className}`}
    >
      {children}
    </button>
  );
}

function Selo({ status }: { status: Status }) {
  const s = {
    aguardando: { t: "Aguardando", c: "bg-amber-100 text-amber-800", i: Clock },
    dados: { t: "Dados ok", c: "bg-sky-100 text-sky-800", i: UserRound },
    assinado: { t: "Termo assinado", c: "bg-green-100 text-green-800", i: Check },
  }[status];
  const I = s.i;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${s.c}`}>
      <I className="h-3.5 w-3.5" /> {s.t}
    </span>
  );
}

function AvisoDemo() {
  return (
    <div className="bg-ink px-4 py-2 text-center text-xs text-nevoa">
      <span className="font-semibold text-trilha">Demonstração.</span> Nada é salvo nem cobrado. Os e-mails são simulados
      nesta tela.
    </div>
  );
}

/* ================================================================== */
/* Termo (modelo)                                                     */
/* ================================================================== */

function TextoTermo({ prova }: { prova?: Prova }) {
  const { grupo } = useEvento();
  return (
    <div className="space-y-3 text-sm leading-relaxed text-ink/80">
      <p className="rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">
        TEXTO DE EXEMPLO. Este é um modelo para a demonstração e não tem valor jurídico.
      </p>
      <p>
        Declaro que estou em boas condições de saúde e apto(a) a participar da prova{" "}
        <strong>{prova?.nome ?? "escolhida"}</strong>
        {prova ? `, em ${prova.data}` : ""}, organizada por {grupo.nome}.
      </p>
      <p>
        Estou ciente de que trilhas envolvem terreno irregular, subidas, descidas, travessias de água e exposição ao
        clima, e assumo os riscos naturais da atividade.
      </p>
      <p>
        Autorizo o uso dos meus dados para o seguro do evento e o uso da minha imagem em fotos e vídeos da prova.
      </p>
      <p>Comprometo-me a seguir o regulamento e as orientações da organização e dos staffs no percurso.</p>
    </div>
  );
}

/* ================================================================== */
/* Assinatura com o dedo                                              */
/* ================================================================== */

function Assinatura({ onChange }: { onChange: (ok: boolean) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const desenhando = useRef(false);
  const [vazio, setVazio] = useState(true);

  useEffect(() => {
    const c = ref.current!;
    const r = c.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    c.width = r.width * dpr;
    c.height = r.height * dpr;
    const ctx = c.getContext("2d")!;
    ctx.scale(dpr, dpr);
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#0E1220";
  }, []);

  const ponto = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <div>
      <div className="relative rounded-2xl border-2 border-dashed border-ink/20 bg-white">
        <canvas
          ref={ref}
          className="block h-44 w-full touch-none rounded-2xl"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            desenhando.current = true;
            const ctx = ref.current!.getContext("2d")!;
            const p = ponto(e);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
          }}
          onPointerMove={(e) => {
            if (!desenhando.current) return;
            const ctx = ref.current!.getContext("2d")!;
            const p = ponto(e);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
            if (vazio) {
              setVazio(false);
              onChange(true);
            }
          }}
          onPointerUp={() => (desenhando.current = false)}
          onPointerCancel={() => (desenhando.current = false)}
          aria-label="Área para assinar com o dedo"
        />
        {vazio && (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-ink/35">
            Assine aqui com o dedo
          </span>
        )}
        <span className="pointer-events-none absolute right-6 bottom-8 left-6 border-b border-ink/20" />
      </div>
      <button
        type="button"
        className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-ink/60 hover:text-ink"
        onClick={() => {
          const c = ref.current!;
          c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
          setVazio(true);
          onChange(false);
        }}
      >
        <Eraser className="h-4 w-4" /> Limpar e assinar de novo
      </button>
    </div>
  );
}

/* ================================================================== */
/* Componente principal                                               */
/* ================================================================== */

type Tela = "cadastro" | "painel" | "membro";

export function CadastroEquipe({
  corCabecalho = "bg-gradient-to-b from-green-900 to-green-800",
  valorEquipe = 1000,
  maxMembros = 9,
  ...resto
}: ConfigEvento) {
  const config = { corCabecalho, valorEquipe, maxMembros, ...resto };
  return (
    <Ctx.Provider value={config}>
      <Fluxo />
    </Ctx.Provider>
  );
}

function Fluxo() {
  const { provas, valorEquipe: VALOR_EQUIPE, maxMembros: MAX_MEMBROS, onVoltar } = useEvento();
  const primeiro = provas.length === 1 ? 2 : 1;
  const [tela, setTela] = useState<Tela>("cadastro");
  const [passo, setPasso] = useState(primeiro);
  const [provaId, setProvaId] = useState<string>(provas.length === 1 ? provas[0].id : "");
  const [equipe, setEquipe] = useState("");
  const [resp, setResp] = useState<Responsavel>(vazioResp);
  const [membros, setMembros] = useState<{ nome: string; email: string }[]>([
    { nome: "", email: "" },
    { nome: "", email: "" },
  ]);
  const [aceite, setAceite] = useState(false);
  const [verTermo, setVerTermo] = useState(false);
  const [tentou, setTentou] = useState(false);
  const [pagando, setPagando] = useState(false);
  const [inscritos, setInscritos] = useState<Membro[]>([]);
  const [membroAberto, setMembroAberto] = useState<string>("");
  const [aviso, setAviso] = useState("");

  const prova = provas.find((p) => p.id === provaId);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [passo, tela]);

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(""), 3000);
    return () => clearTimeout(t);
  }, [aviso]);

  /* ---------- validação ---------- */

  const errosResp: Partial<Record<keyof Responsavel | "equipe", string>> = {};
  if (!equipe.trim()) errosResp.equipe = "Dê um nome para a equipe.";
  if (resp.nome.trim().split(/\s+/).length < 2) errosResp.nome = "Escreva nome e sobrenome.";
  if (!cpfValido(resp.cpf)) errosResp.cpf = "CPF inválido. Confira os números.";
  const idResp = idade(resp.nascimento);
  if (!resp.nascimento) errosResp.nascimento = "Informe a data de nascimento.";
  else if (idResp !== null && idResp < 18) errosResp.nascimento = "O responsável pela equipe precisa ter 18 anos ou mais.";
  if (!resp.sexo) errosResp.sexo = "Escolha uma opção.";
  if (!emailValido(resp.email)) errosResp.email = "E-mail inválido.";
  if (resp.telefone.replace(/\D/g, "").length < 10) errosResp.telefone = "Telefone com DDD.";

  const todosEmails = [resp.email, ...membros.map((m) => m.email)].map((e) => e.trim().toLowerCase());
  const errosMembros = membros.map((m, i) => {
    const e: { nome?: string; email?: string } = {};
    if (!m.nome.trim()) e.nome = "Escreva o nome.";
    if (!emailValido(m.email)) e.email = "E-mail inválido.";
    else if (todosEmails.indexOf(m.email.trim().toLowerCase()) !== i + 1)
      e.email = "Esse e-mail já está na equipe. Cada pessoa precisa de um e-mail próprio.";
    return e;
  });

  const passoValido = (n: number) => {
    if (n === 1) return Boolean(provaId);
    if (n === 2) return Object.keys(errosResp).length === 0;
    if (n === 3) return errosMembros.every((e) => !e.nome && !e.email);
    if (n === 4) return aceite;
    return true;
  };

  const avancar = () => {
    if (!passoValido(passo)) {
      setTentou(true);
      return;
    }
    setTentou(false);
    setPasso((p) => p + 1);
  };

  const pagar = () => {
    if (!aceite) {
      setTentou(true);
      return;
    }
    setPagando(true);
    setTimeout(() => {
      const hora = agora();
      setInscritos(
        membros.map((m, i) => ({
          id: `m${i}`,
          nome: m.nome.trim(),
          email: m.email.trim().toLowerCase(),
          codigo: novoCodigo(),
          status: "aguardando",
          enviadoEm: hora,
        })),
      );
      setPagando(false);
      setTela("painel");
    }, 1400);
  };

  const atualizarMembro = (id: string, dados: Partial<Membro>) =>
    setInscritos((lista) => lista.map((m) => (m.id === id ? { ...m, ...dados } : m)));

  /* ---------- telas ---------- */

  if (tela === "membro") {
    const m = inscritos.find((x) => x.id === membroAberto)!;
    return (
      <TelaMembro
        membro={m}
        prova={prova!}
        equipe={equipe}
        responsavel={resp.nome}
        onVoltar={() => setTela("painel")}
        onSalvar={(dados) => atualizarMembro(m.id, dados)}
      />
    );
  }

  if (tela === "painel") {
    const prontos = inscritos.filter((m) => m.status === "assinado").length + 1;
    const total = inscritos.length + 1;
    return (
      <div className="min-h-screen bg-areia">
        <AvisoDemo />
        <CabecalhoGrupo />
        <main className="mx-auto max-w-2xl px-4 pt-6 pb-16">
          <div className="rounded-3xl bg-green-700 p-6 text-white">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-green-700">
              <Check className="h-7 w-7" strokeWidth={3} />
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold">Equipe inscrita!</h1>
            <p className="mt-2 text-white/90">
              <strong>{equipe}</strong> está garantida no <strong>{prova?.nome}</strong> ({prova?.data}). Pagamento de{" "}
              {moeda(VALOR_EQUIPE)} confirmado.
            </p>
          </div>

          <div className="mt-6 rounded-3xl bg-white p-5 ring-1 ring-ink/5 sm:p-6">
            <h2 className="font-display text-xl font-bold">E agora?</h2>
            <p className="mt-2 text-ink/70">
              Cada integrante recebeu um <strong>e-mail</strong> com um link e um <strong>código de 6 números</strong>.
              Por ele, a pessoa completa CPF, nascimento e sexo e <strong>assina o termo com o dedo</strong>. Se for
              menor de idade, o termo vai para o e-mail do pai ou da mãe.
            </p>

            <div className="mt-5 flex items-center justify-between text-sm font-semibold">
              <span>Situação da equipe</span>
              <span>
                {prontos} de {total} prontos
              </span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-areia-2">
              <div
                className="h-full rounded-full bg-green-600 transition-all"
                style={{ width: `${(prontos / total) * 100}%` }}
              />
            </div>

            <ul className="mt-5 divide-y divide-ink/10">
              <li className="flex flex-wrap items-center justify-between gap-2 py-4">
                <div className="min-w-0">
                  <p className="font-semibold">
                    {resp.nome} <span className="text-xs font-normal text-ink/50">(você, responsável)</span>
                  </p>
                  <p className="truncate text-sm text-ink/60">{resp.email}</p>
                </div>
                <Selo status="assinado" />
              </li>
              {inscritos.map((m) => (
                <li key={m.id} className="py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold">{m.nome}</p>
                      <p className="truncate text-sm text-ink/60">{m.email}</p>
                    </div>
                    <Selo status={m.status} />
                  </div>
                  {m.status !== "assinado" && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-3 py-2 text-sm font-medium hover:bg-areia"
                        onClick={() => {
                          atualizarMembro(m.id, { enviadoEm: agora() });
                          setAviso(`E-mail reenviado para ${m.email}`);
                        }}
                      >
                        <RotateCw className="h-4 w-4" /> Reenviar e-mail
                      </button>
                      <button
                        className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-2 text-sm font-medium text-white hover:bg-asfalto"
                        onClick={() => {
                          setMembroAberto(m.id);
                          setTela("membro");
                        }}
                      >
                        <Mail className="h-4 w-4" /> Ver como {m.nome.split(" ")[0]}
                      </button>
                    </div>
                  )}
                  {m.status !== "assinado" && (
                    <p className="mt-2 text-xs text-ink/45">Último e-mail enviado às {m.enviadoEm}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 text-center text-sm text-ink/55">
            Dica da demonstração: toque em <strong>“Ver como…”</strong> para fazer o caminho de um integrante.
          </p>
        </main>
        {aviso && (
          <div className="fixed inset-x-4 bottom-6 z-50 mx-auto max-w-md rounded-2xl bg-ink px-4 py-3 text-center text-sm text-white shadow-2xl">
            {aviso}
          </div>
        )}
      </div>
    );
  }

  /* ---------- cadastro (passos 1 a 4) ---------- */

  const PASSOS = ["Prova", "Você", "Equipe", "Pagar"];

  return (
    <div className="min-h-screen bg-areia">
      <AvisoDemo />
      <CabecalhoGrupo />

      <main className="mx-auto max-w-2xl px-4 pt-6 pb-32">
        {/* indicador de passos */}
        <ol className={`grid gap-2 ${primeiro === 1 ? "grid-cols-4" : "grid-cols-3"}`}>
          {PASSOS.slice(primeiro - 1).map((p, i) => {
            const n = i + primeiro;
            const feito = n < passo;
            const atual = n === passo;
            return (
              <li key={p} className="text-center">
                <div
                  className={`h-1.5 rounded-full ${feito ? "bg-green-600" : atual ? "bg-largada" : "bg-ink/10"}`}
                />
                <span className={`mt-2 block text-xs font-semibold ${atual ? "text-ink" : "text-ink/45"}`}>
                  {i + 1}. {p}
                </span>
              </li>
            );
          })}
        </ol>

        {passo === 1 && (
          <section className="mt-8">
            <h1 className="font-display text-3xl font-extrabold">Escolha a prova</h1>
            <p className="mt-2 text-ink/70">
              O valor é <strong>{moeda(VALOR_EQUIPE)} por equipe</strong>, com até {MAX_MEMBROS + 1} pessoas.
            </p>
            <div className="mt-6 space-y-3">
              {provas.map((p) => {
                const sel = p.id === provaId;
                return (
                  <button
                    key={p.id}
                    onClick={() => setProvaId(p.id)}
                    className={`flex w-full items-center gap-4 rounded-2xl border-2 bg-white p-4 text-left transition ${
                      sel ? "border-largada ring-4 ring-largada/15" : "border-transparent ring-1 ring-ink/10"
                    }`}
                  >
                    <span className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-green-800 text-white">
                      <span className="font-display text-2xl leading-none font-extrabold">{p.dia}</span>
                      <span className="text-[11px] font-bold tracking-wider">{p.mes}</span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-lg leading-tight font-bold">{p.nome}</span>
                      <span className="mt-1 flex items-center gap-1 text-sm text-ink/60">
                        <CalendarDays className="h-3.5 w-3.5" /> {p.data} · {p.distancia}
                      </span>
                      <span className="flex items-center gap-1 text-sm text-ink/60">
                        <MapPin className="h-3.5 w-3.5" /> {p.local}
                      </span>
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 ${
                        sel ? "border-largada bg-largada text-white" : "border-ink/20"
                      }`}
                    >
                      {sel && <Check className="h-4 w-4" strokeWidth={3} />}
                    </span>
                  </button>
                );
              })}
            </div>
            {tentou && !provaId && (
              <p className="mt-3 flex items-center gap-1.5 text-sm text-red-600">
                <CircleAlert className="h-4 w-4" /> Escolha uma das provas para continuar.
              </p>
            )}
          </section>
        )}

        {passo === 2 && (
          <section className="mt-8">
            <h1 className="font-display text-3xl font-extrabold">Seus dados</h1>
            <p className="mt-2 text-ink/70">
              Você é o <strong>responsável pela equipe</strong>. Os dados completos servem para o seguro.
            </p>
            <div className="mt-6 space-y-5 rounded-3xl bg-white p-5 ring-1 ring-ink/5 sm:p-6">
              <Campo rotulo="Nome da equipe" erro={tentou ? errosResp.equipe : undefined}>
                <input
                  className={estiloInput}
                  value={equipe}
                  onChange={(e) => setEquipe(e.target.value)}
                  placeholder="Ex.: Pés de Barro"
                />
              </Campo>
              <hr className="border-ink/10" />
              <Campo rotulo="Seu nome completo" erro={tentou ? errosResp.nome : undefined}>
                <input
                  className={estiloInput}
                  value={resp.nome}
                  autoComplete="name"
                  onChange={(e) => setResp({ ...resp, nome: e.target.value })}
                />
              </Campo>
              <div className="grid gap-5 sm:grid-cols-2">
                <Campo rotulo="CPF" erro={tentou ? errosResp.cpf : undefined}>
                  <input
                    className={estiloInput}
                    inputMode="numeric"
                    placeholder="000.000.000-00"
                    value={resp.cpf}
                    onChange={(e) => setResp({ ...resp, cpf: mascaraCpf(e.target.value) })}
                  />
                </Campo>
                <Campo rotulo="Data de nascimento" erro={tentou ? errosResp.nascimento : undefined}>
                  <input
                    type="date"
                    className={estiloInput}
                    value={resp.nascimento}
                    onChange={(e) => setResp({ ...resp, nascimento: e.target.value })}
                  />
                </Campo>
              </div>
              <Campo grupo rotulo="Sexo" erro={tentou ? errosResp.sexo : undefined}>
                <EscolhaSexo valor={resp.sexo} onChange={(s) => setResp({ ...resp, sexo: s })} />
              </Campo>
              <Campo rotulo="E-mail" erro={tentou ? errosResp.email : undefined}>
                <input
                  type="email"
                  className={estiloInput}
                  autoComplete="email"
                  value={resp.email}
                  onChange={(e) => setResp({ ...resp, email: e.target.value })}
                />
              </Campo>
              <Campo rotulo="Celular (com DDD)" erro={tentou ? errosResp.telefone : undefined}>
                <input
                  className={estiloInput}
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="(49) 99999-9999"
                  value={resp.telefone}
                  onChange={(e) => setResp({ ...resp, telefone: mascaraTelefone(e.target.value) })}
                />
              </Campo>
            </div>
          </section>
        )}

        {passo === 3 && (
          <section className="mt-8">
            <h1 className="font-display text-3xl font-extrabold">Quem corre com você?</h1>
            <p className="mt-2 text-ink/70">
              Só <strong>nome e e-mail</strong> de cada pessoa. O resto ela mesma completa pelo link que vai receber por
              e-mail.
            </p>
            <div className="mt-6 space-y-3">
              {membros.map((m, i) => (
                <div key={i} className="rounded-3xl bg-white p-5 ring-1 ring-ink/5">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-semibold">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-areia text-sm">
                        {i + 2}
                      </span>
                      Integrante {i + 2}
                    </span>
                    {membros.length > MIN_MEMBROS && (
                      <button
                        className="flex items-center gap-1 text-sm text-ink/50 hover:text-red-600"
                        onClick={() => setMembros(membros.filter((_, j) => j !== i))}
                      >
                        <Trash2 className="h-4 w-4" /> Remover
                      </button>
                    )}
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <Campo rotulo="Nome" erro={tentou ? errosMembros[i].nome : undefined}>
                      <input
                        className={estiloInput}
                        value={m.nome}
                        onChange={(e) =>
                          setMembros(membros.map((x, j) => (j === i ? { ...x, nome: e.target.value } : x)))
                        }
                      />
                    </Campo>
                    <Campo rotulo="E-mail" erro={tentou ? errosMembros[i].email : undefined}>
                      <input
                        type="email"
                        className={estiloInput}
                        value={m.email}
                        onChange={(e) =>
                          setMembros(membros.map((x, j) => (j === i ? { ...x, email: e.target.value } : x)))
                        }
                      />
                    </Campo>
                  </div>
                </div>
              ))}
            </div>
            {membros.length < MAX_MEMBROS && (
              <button
                onClick={() => setMembros([...membros, { nome: "", email: "" }])}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-ink/20 py-4 font-semibold text-ink/70 hover:border-largada hover:text-largada"
              >
                <Plus className="h-5 w-5" /> Adicionar integrante
              </button>
            )}
            <p className="mt-4 flex gap-2 rounded-2xl bg-sky-50 p-4 text-sm text-sky-900">
              <Mail className="h-5 w-5 shrink-0" />
              Cada pessoa precisa de um e-mail próprio. Se alguém for menor de idade, o termo vai para o e-mail do pai
              ou da mãe.
            </p>
          </section>
        )}

        {passo === 4 && (
          <section className="mt-8">
            <h1 className="font-display text-3xl font-extrabold">Confira e pague</h1>
            <div className="mt-6 space-y-3 rounded-3xl bg-white p-5 ring-1 ring-ink/5 sm:p-6">
              <Linha
                rotulo="Prova"
                valor={`${prova?.nome} · ${prova?.data}`}
                onEditar={primeiro === 1 ? () => setPasso(1) : undefined}
              />
              <Linha rotulo="Equipe" valor={equipe} onEditar={() => setPasso(2)} />
              <Linha rotulo="Responsável" valor={`${resp.nome} · ${resp.email}`} onEditar={() => setPasso(2)} />
              <Linha
                rotulo={`Integrantes (${membros.length + 1} no total)`}
                valor={membros.map((m) => m.nome).join(", ")}
                onEditar={() => setPasso(3)}
              />
              <div className="flex items-center justify-between border-t border-ink/10 pt-4">
                <span className="font-semibold">Total</span>
                <span className="font-display text-3xl font-extrabold">{moeda(VALOR_EQUIPE)}</span>
              </div>
            </div>

            <div className="mt-4 rounded-3xl bg-white p-5 ring-1 ring-ink/5 sm:p-6">
              <label className="flex cursor-pointer gap-3">
                <input
                  type="checkbox"
                  className="mt-1 h-5 w-5 shrink-0 accent-largada"
                  checked={aceite}
                  onChange={(e) => setAceite(e.target.checked)}
                />
                <span>
                  Li e aceito o{" "}
                  <button type="button" className="font-semibold text-largada underline" onClick={() => setVerTermo(!verTermo)}>
                    termo de responsabilidade
                  </button>{" "}
                  e o regulamento da prova.
                </span>
              </label>
              {verTermo && (
                <div className="mt-4 rounded-2xl bg-areia p-4">
                  <TextoTermo prova={prova} />
                </div>
              )}
              {tentou && !aceite && (
                <p className="mt-3 flex items-center gap-1.5 text-sm text-red-600">
                  <CircleAlert className="h-4 w-4" /> Marque o aceite para pagar.
                </p>
              )}
            </div>
          </section>
        )}
      </main>

      {/* barra fixa de navegação: fácil de alcançar com o polegar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-2xl gap-3 px-4 py-3">
          {(passo > primeiro || onVoltar) && (
            <Botao
              variante="secundario"
              onClick={() => (passo > primeiro ? setPasso(passo - 1) : onVoltar?.())}
              className="px-4"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only sm:not-sr-only">Voltar</span>
            </Botao>
          )}
          {passo < 4 ? (
            <Botao onClick={avancar} className="flex-1">
              Continuar <ArrowRight className="h-5 w-5" />
            </Botao>
          ) : (
            <Botao variante="verde" onClick={pagar} disabled={pagando} className="flex-1">
              {pagando ? "Confirmando pagamento…" : `Pagar ${moeda(VALOR_EQUIPE)} com Pix`}
            </Botao>
          )}
        </div>
      </div>
    </div>
  );
}

function Linha({ rotulo, valor, onEditar }: { rotulo: string; valor: string; onEditar?: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-xs font-semibold tracking-wide text-ink/50 uppercase">{rotulo}</p>
        <p className="mt-0.5 font-medium break-words">{valor}</p>
      </div>
      {onEditar && (
        <button onClick={onEditar} className="shrink-0 text-sm font-semibold text-largada">
          Alterar
        </button>
      )}
    </div>
  );
}

function EscolhaSexo({ valor, onChange }: { valor: string; onChange: (v: string) => void }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {["Feminino", "Masculino"].map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange(s)}
          className={`rounded-xl border-2 py-3.5 font-semibold transition ${
            valor === s ? "border-largada bg-largada/10 text-largada" : "border-ink/15 bg-white text-ink/70"
          }`}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

function CabecalhoGrupo() {
  const { grupo, Logo, corCabecalho, onVoltar } = useEvento();
  return (
    <header className={`${corCabecalho} text-white`}>
      <div className="mx-auto flex max-w-2xl items-center gap-4 px-4 py-5">
        <Logo className="h-14 w-14 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="font-display text-xl leading-tight font-extrabold">{grupo.nome}</p>
          <p className="text-sm text-white/75">{grupo.cidade}</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-white/60 uppercase">
            <Users className="h-3.5 w-3.5" /> Inscrição de equipes
          </p>
        </div>
        {onVoltar && (
          <button onClick={onVoltar} className="shrink-0 rounded-full bg-white/15 px-3 py-2 text-xs font-semibold whitespace-nowrap">
            Ver evento
          </button>
        )}
        <Link href="/" className="hidden items-center gap-1.5 text-xs text-white/70 sm:flex" title="Feito com Partimo">
          <Simbolo className="h-6 w-6" /> partimo
        </Link>
      </div>
    </header>
  );
}

/* ================================================================== */
/* Tela do integrante (o que ele vê ao abrir o link do e-mail)        */
/* ================================================================== */

function TelaMembro({
  membro,
  prova,
  equipe,
  responsavel,
  onVoltar,
  onSalvar,
}: {
  membro: Membro;
  prova: Prova;
  equipe: string;
  responsavel: string;
  onVoltar: () => void;
  onSalvar: (d: Partial<Membro>) => void;
}) {
  const [etapa, setEtapa] = useState<"email" | "codigo" | "dados" | "termo" | "pronto">(
    membro.status === "dados" ? "termo" : "email",
  );
  const { grupo, Logo } = useEvento();
  const [codigo, setCodigo] = useState("");
  const [erroCodigo, setErroCodigo] = useState("");
  const [cpf, setCpf] = useState(membro.cpf ?? "");
  const [nascimento, setNascimento] = useState(membro.nascimento ?? "");
  const [sexo, setSexo] = useState(membro.sexo ?? "");
  const [emailPais, setEmailPais] = useState(membro.emailResponsavelLegal ?? "");
  const [tentou, setTentou] = useState(false);
  const [assinou, setAssinou] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [etapa]);

  const anos = idade(nascimento);
  const menor = anos !== null && anos < 18;
  const primeiroNome = membro.nome.split(" ")[0];

  const erros: Record<string, string> = {};
  if (!cpfValido(cpf)) erros.cpf = "CPF inválido. Confira os números.";
  if (!nascimento) erros.nascimento = "Informe a data de nascimento.";
  if (!sexo) erros.sexo = "Escolha uma opção.";
  if (menor) {
    if (!emailValido(emailPais)) erros.emailPais = "Informe o e-mail do pai ou da mãe.";
    else if (emailPais.trim().toLowerCase() === membro.email) erros.emailPais = "Use um e-mail diferente do seu.";
  }

  return (
    <div className="min-h-screen bg-areia">
      <div className="flex items-center justify-between gap-3 bg-ink px-4 py-2 text-xs text-nevoa">
        <span>
          <span className="font-semibold text-trilha">Simulação:</span> você está vendo o que{" "}
          <strong className="text-white">{primeiroNome}</strong> vê.
        </span>
        <button onClick={onVoltar} className="shrink-0 font-semibold text-white underline">
          Voltar ao painel
        </button>
      </div>

      <main className="mx-auto max-w-2xl px-4 pt-6 pb-16">
        {etapa === "email" && (
          <section>
            <p className="text-sm font-semibold text-ink/50">Caixa de entrada de {membro.email}</p>
            <article className="mt-3 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5">
              <div className="border-b border-ink/10 px-5 py-4">
                <p className="text-sm text-ink/60">De: {grupo.nome} via Partimo</p>
                <p className="mt-1 font-semibold">
                  {primeiroNome}, complete sua inscrição na equipe {equipe}
                </p>
              </div>
              <div className="space-y-4 px-5 py-6">
                <Logo className="h-12 w-12" />
                <p>Olá, {primeiroNome}!</p>
                <p>
                  <strong>{responsavel}</strong> inscreveu você na equipe <strong>{equipe}</strong> para o{" "}
                  <strong>{prova.nome}</strong>, em {prova.data}. A inscrição já está paga.
                </p>
                <p>Falta só você completar seus dados e assinar o termo. Leva 2 minutos.</p>
                <div className="rounded-2xl bg-areia p-4 text-center">
                  <p className="text-sm text-ink/60">Seu código</p>
                  <p className="mt-1 font-mono text-3xl font-bold tracking-[0.3em]">{membro.codigo}</p>
                </div>
                <Botao onClick={() => setEtapa("codigo")} className="w-full">
                  Completar minha inscrição <ArrowRight className="h-5 w-5" />
                </Botao>
              </div>
            </article>
          </section>
        )}

        {etapa === "codigo" && (
          <section className="mx-auto max-w-sm pt-6 text-center">
            <Logo className="mx-auto h-16 w-16" />
            <h1 className="mt-5 font-display text-3xl font-extrabold">Digite o código</h1>
            <p className="mt-2 text-ink/70">São os 6 números que chegaram no seu e-mail.</p>
            <input
              autoFocus
              inputMode="numeric"
              maxLength={6}
              value={codigo}
              onChange={(e) => {
                setCodigo(e.target.value.replace(/\D/g, ""));
                setErroCodigo("");
              }}
              className="mt-6 w-full rounded-2xl border-2 border-ink/15 bg-white py-4 text-center font-mono text-3xl tracking-[0.4em] outline-none focus:border-largada"
              placeholder="••••••"
              aria-label="Código de 6 números"
            />
            {erroCodigo && <p className="mt-2 text-sm text-red-600">{erroCodigo}</p>}
            <Botao
              className="mt-5 w-full"
              disabled={codigo.length !== 6}
              onClick={() =>
                codigo === membro.codigo ? setEtapa("dados") : setErroCodigo("Código não confere. Veja o e-mail de novo.")
              }
            >
              Confirmar
            </Botao>
            <p className="mt-4 text-xs text-ink/45">Na demonstração, o código é {membro.codigo}.</p>
          </section>
        )}

        {etapa === "dados" && (
          <section>
            <h1 className="font-display text-3xl font-extrabold">Oi, {primeiroNome}!</h1>
            <p className="mt-2 text-ink/70">Complete seus dados. Eles são usados no seguro da prova.</p>
            <div className="mt-6 space-y-5 rounded-3xl bg-white p-5 ring-1 ring-ink/5 sm:p-6">
              <Campo rotulo="Nome">
                <input className={`${estiloInput} bg-areia`} value={membro.nome} readOnly />
              </Campo>
              <Campo rotulo="CPF" erro={tentou ? erros.cpf : undefined}>
                <input
                  className={estiloInput}
                  inputMode="numeric"
                  placeholder="000.000.000-00"
                  value={cpf}
                  onChange={(e) => setCpf(mascaraCpf(e.target.value))}
                />
              </Campo>
              <Campo rotulo="Data de nascimento" erro={tentou ? erros.nascimento : undefined}>
                <input
                  type="date"
                  className={estiloInput}
                  value={nascimento}
                  onChange={(e) => setNascimento(e.target.value)}
                />
              </Campo>
              <Campo grupo rotulo="Sexo" erro={tentou ? erros.sexo : undefined}>
                <EscolhaSexo valor={sexo} onChange={setSexo} />
              </Campo>
              {menor && (
                <div className="rounded-2xl bg-amber-50 p-4">
                  <p className="flex items-center gap-2 font-semibold text-amber-900">
                    <CircleAlert className="h-5 w-5" /> Você tem {anos} anos
                  </p>
                  <p className="mt-1 text-sm text-amber-900/80">
                    Para menores de 18, quem assina o termo é o pai ou a mãe. Vamos mandar para o e-mail dele(a).
                  </p>
                  <div className="mt-4">
                    <Campo rotulo="E-mail do pai ou da mãe" erro={tentou ? erros.emailPais : undefined}>
                      <input
                        type="email"
                        className={estiloInput}
                        value={emailPais}
                        onChange={(e) => setEmailPais(e.target.value)}
                      />
                    </Campo>
                  </div>
                </div>
              )}
            </div>
            <Botao
              className="mt-6 w-full"
              onClick={() => {
                if (Object.keys(erros).length) return setTentou(true);
                onSalvar({
                  cpf,
                  nascimento,
                  sexo,
                  emailResponsavelLegal: menor ? emailPais.trim().toLowerCase() : undefined,
                  status: "dados",
                });
                setEtapa("termo");
              }}
            >
              {menor ? "Salvar e enviar termo para o responsável" : "Salvar e ir para o termo"}
              <ArrowRight className="h-5 w-5" />
            </Botao>
          </section>
        )}

        {etapa === "termo" && (
          <section>
            {menor || membro.emailResponsavelLegal ? (
              <div className="mb-5 rounded-2xl bg-sky-50 p-4 text-sm text-sky-900">
                <p className="font-semibold">
                  Termo enviado por e-mail para {membro.emailResponsavelLegal ?? emailPais}.
                </p>
                <p className="mt-1">
                  Abaixo, a simulação do que o pai ou a mãe vê ao abrir o e-mail e assinar pelo celular.
                </p>
              </div>
            ) : null}
            <h1 className="font-display text-3xl font-extrabold">Termo de responsabilidade</h1>
            <p className="mt-2 text-ink/70">Leia com atenção e assine com o dedo no quadro abaixo.</p>
            <div className="mt-6 rounded-3xl bg-white p-5 ring-1 ring-ink/5 sm:p-6">
              <TextoTermo prova={prova} />
              <p className="mt-5 text-sm">
                Participante: <strong>{membro.nome}</strong>
                {membro.cpf ? ` · CPF ${membro.cpf}` : ""}
              </p>
              <div className="mt-4">
                <Assinatura onChange={setAssinou} />
              </div>
            </div>
            <Botao
              variante="verde"
              className="mt-6 w-full"
              disabled={!assinou}
              onClick={() => {
                onSalvar({ status: "assinado" });
                setEtapa("pronto");
              }}
            >
              <FileSignature className="h-5 w-5" /> Assinar termo
            </Botao>
          </section>
        )}

        {etapa === "pronto" && (
          <section className="pt-8 text-center">
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-600 text-white">
              <Check className="h-10 w-10" strokeWidth={3} />
            </span>
            <h1 className="mt-6 font-display text-3xl font-extrabold">Tudo certo, {primeiroNome}!</h1>
            <p className="mx-auto mt-2 max-w-sm text-ink/70">
              Sua inscrição na equipe <strong>{equipe}</strong> está completa. Nos vemos no {prova.nome}, em{" "}
              {prova.data}.
            </p>
            <Botao variante="secundario" className="mt-8" onClick={onVoltar}>
              <ArrowLeft className="h-5 w-5" /> Voltar ao painel do responsável
            </Botao>
          </section>
        )}
      </main>
    </div>
  );
}
