/**
 * Registros do fiscal guardados no próprio aparelho (localStorage).
 * Na versão real, a fila vai para o Supabase quando houver internet;
 * aqui a "sincronização" é simulada.
 */
import { useSyncExternalStore } from "react";

export type TipoRegistro = "largada" | "chegada" | "erros";

export type Registro = {
  id: string;
  equipe: number;
  tipo: TipoRegistro;
  /** horário (ms) para largada/chegada; quantidade para erros */
  valor: number;
  /** quando foi registrado no celular */
  hora: number;
  enviado: boolean;
  anulado?: boolean;
};

export type Sessao = { fiscal: string; posto: number };

const CHAVE_SESSAO = "partimo-fiscal-sessao";
const CHAVE_ONLINE = "partimo-fiscal-online";
export const chavePosto = (p: number) => `partimo-fiscal-posto-${p}`;

/* ---------- loja mínima sobre o localStorage ---------- */

const ouvintes = new Set<() => void>();
const cache = new Map<string, { bruto: string | null; valor: unknown }>();

function avisar() {
  ouvintes.forEach((f) => f());
}

function assinar(f: () => void) {
  ouvintes.add(f);
  const aoMudar = (ev: StorageEvent) => {
    if (ev.key?.startsWith("partimo-fiscal")) f();
  };
  window.addEventListener("storage", aoMudar);
  return () => {
    ouvintes.delete(f);
    window.removeEventListener("storage", aoMudar);
  };
}

function ler<T>(chave: string, padrao: T): T {
  const bruto = localStorage.getItem(chave);
  const c = cache.get(chave);
  if (c && c.bruto === bruto) return c.valor as T;
  let valor: T = padrao;
  try {
    if (bruto !== null) valor = JSON.parse(bruto) as T;
  } catch {
    valor = padrao;
  }
  cache.set(chave, { bruto, valor });
  return valor;
}

function gravar(chave: string, valor: unknown) {
  if (valor === null) localStorage.removeItem(chave);
  else localStorage.setItem(chave, JSON.stringify(valor));
  avisar();
}

const VAZIO: Registro[] = [];

/** undefined = ainda carregando (no servidor) */
export function useSessao(): Sessao | null | undefined {
  return useSyncExternalStore(
    assinar,
    () => ler<Sessao | null>(CHAVE_SESSAO, null),
    () => undefined,
  );
}

export function salvarSessao(s: Sessao | null) {
  gravar(CHAVE_SESSAO, s);
}

export function useOnline(): boolean {
  return useSyncExternalStore(
    assinar,
    () => ler<boolean>(CHAVE_ONLINE, true),
    () => true,
  );
}

export function definirOnline(v: boolean) {
  gravar(CHAVE_ONLINE, v);
}

export function useRegistros(posto: number): Registro[] {
  return useSyncExternalStore(
    assinar,
    () => ler<Registro[]>(chavePosto(posto), VAZIO),
    () => VAZIO,
  );
}

export function lerRegistros(posto: number): Registro[] {
  return ler<Registro[]>(chavePosto(posto), VAZIO);
}

export function salvarRegistros(posto: number, regs: Registro[]) {
  gravar(chavePosto(posto), regs);
}

/** Lê todos os postos de uma vez (tela do organizador). */
export function useTodosPostos(qtd: number): (Registro[] | null)[] {
  const snap = useSyncExternalStore(
    assinar,
    () => Array.from({ length: qtd }, (_, p) => localStorage.getItem(chavePosto(p))).join("\u0000"),
    () => "",
  );
  if (!snap) return Array.from({ length: qtd }, () => null);
  return Array.from({ length: qtd }, (_, p) => (localStorage.getItem(chavePosto(p)) ? lerRegistros(p) : null));
}

export function novoId() {
  return Math.random().toString(36).slice(2, 10);
}

/* ---------- estado de cada equipe num posto ---------- */

export type EstadoEquipe = {
  largada?: number;
  chegada?: number;
  erros?: number;
  /** tempo final em segundos, já com penalidade */
  tempo?: number;
  pendente: boolean;
};

export const PENALIDADE_ERRO = 30;

export function estadoEquipe(regs: Registro[], e: number, comErros: boolean): EstadoEquipe {
  const validos = regs.filter((r) => r.equipe === e && !r.anulado);
  const ultimo = (t: TipoRegistro) => validos.filter((r) => r.tipo === t).at(-1)?.valor;
  const largada = ultimo("largada");
  const chegada = ultimo("chegada");
  const erros = ultimo("erros");
  let tempo: number | undefined;
  if (largada !== undefined && chegada !== undefined && (!comErros || erros !== undefined)) {
    tempo = Math.round((chegada - largada) / 1000) + (erros ?? 0) * PENALIDADE_ERRO;
  }
  return {
    largada,
    chegada,
    erros,
    tempo,
    pendente: regs.some((r) => r.equipe === e && !r.enviado),
  };
}

export function horaCurta(ms: number) {
  return new Date(ms).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

/** horário atual do aparelho (na versão real, corrigido pela hora do servidor) */
export function agoraMs() {
  return Date.now();
}
