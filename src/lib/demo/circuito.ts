/**
 * Cenário de demonstração (sem banco): 10 equipes, 10 provas.
 * Os tempos são gerados de forma determinística (mesma semente = mesmo resultado),
 * então servidor e navegador mostram exatamente os mesmos números.
 */

export type Equipe = { id: string; nome: string; cidade: string; sigla: string };

export type Prova = {
  id: number;
  nome: string;
  tipo: string;
  descricao: string;
  km: number;
  /** posição no mapa (viewBox 0 0 400 760) */
  x: number;
  y: number;
};

export const EVENTO = {
  nome: "Grande Trilha do Oeste",
  edicao: "2027",
  data: "24 de janeiro de 2027",
  local: "Oeste de Santa Catarina",
  distancia: 21,
};

export const EQUIPES: Equipe[] = [
  { id: "100-rumo", nome: "100 Rumo", cidade: "Bom Jesus do Oeste", sigla: "100" },
  { id: "lobos-da-serra", nome: "Lobos da Serra", cidade: "Chapecó", sigla: "LDS" },
  { id: "pes-de-barro", nome: "Pés de Barro", cidade: "Maravilha", sigla: "PDB" },
  { id: "mata-adentro", nome: "Mata Adentro", cidade: "Cunha Porã", sigla: "MAD" },
  { id: "capivaras", nome: "Capivaras do Rio", cidade: "Palmitos", sigla: "CAP" },
  { id: "raiz-forte", nome: "Raiz Forte", cidade: "São Miguel do Oeste", sigla: "RZF" },
  { id: "sem-freio", nome: "Sem Freio", cidade: "Pinhalzinho", sigla: "SFR" },
  { id: "barro-na-bota", nome: "Barro na Bota", cidade: "Modelo", sigla: "BNB" },
  { id: "guerreiros-lajeado", nome: "Guerreiros do Lajeado", cidade: "Saudades", sigla: "GDL" },
  { id: "trilheiros-oeste", nome: "Trilheiros do Oeste", cidade: "Xanxerê", sigla: "TDO" },
];

export const PROVAS: Prova[] = [
  { id: 1, nome: "Largada do Lajeado", tipo: "Corrida", descricao: "Arrancada em estrada de chão até a entrada da mata.", km: 0, x: 200, y: 720 },
  { id: 2, nome: "Subida do Pinheiro", tipo: "Subida", descricao: "Rampa íngreme entre araucárias. Quem poupa perna aqui, ganha lá na frente.", km: 2.4, x: 92, y: 636 },
  { id: 3, nome: "Travessia do Rio", tipo: "Água", descricao: "A equipe atravessa o rio de mãos dadas, com água na cintura.", km: 4.1, x: 210, y: 566 },
  { id: 4, nome: "Tiro ao Alvo", tipo: "Precisão", descricao: "Arco e flecha a 15 metros. Cada integrante atira 3 flechas e cada erro custa 30 segundos.", km: 6.3, x: 318, y: 492 },
  { id: 5, nome: "Lamaçal do Banhado", tipo: "Lama", descricao: "300 metros de barro até o joelho.", km: 8.5, x: 196, y: 420 },
  { id: 6, nome: "Paredão da Pedreira", tipo: "Escalada", descricao: "Subida técnica com corda na antiga pedreira.", km: 10.8, x: 70, y: 344 },
  { id: 7, nome: "Carga de Pneus", tipo: "Força", descricao: "Cada equipe carrega 4 pneus por 400 metros.", km: 13.2, x: 176, y: 266 },
  { id: 8, nome: "Mata Fechada", tipo: "Orientação", descricao: "Trilha estreita com bússola e três postos de controle.", km: 15.6, x: 316, y: 196 },
  { id: 9, nome: "Escada da Cascata", tipo: "Subida", descricao: "212 degraus de pedra ao lado da cachoeira.", km: 18.2, x: 220, y: 118 },
  { id: 10, nome: "Sprint da Chegada", tipo: "Corrida", descricao: "Últimos 800 metros. A equipe cruza a linha junta.", km: 21, x: 110, y: 52 },
];

/** Pontos por colocação em cada prova */
export const PONTOS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

/* -------- geração determinística dos tempos -------- */

function semente(s: number) {
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/** tempo de referência de cada prova, em segundos */
const BASE = [540, 1260, 780, 420, 960, 1140, 840, 1320, 1020, 300];
/** quanto menor, mais forte a equipe (fator sobre o tempo base) */
const FORCA = [0.97, 0.972, 0.974, 0.976, 1.0, 1.01, 1.025, 1.04, 1.07, 1.1];

const rnd = semente(8422);

/** tempos[equipe][prova] em segundos */
export const TEMPOS: number[][] = EQUIPES.map((_, e) =>
  PROVAS.map((_, p) => Math.round(BASE[p] * (FORCA[e] + (rnd() - 0.5) * 0.14))),
);

/* -------- cálculos -------- */

export type Linha = { equipe: number; tempo: number; posicao: number; pontos: number; diferenca: number };

/** classificação de uma prova (índice 0..9) */
export function classificacaoProva(p: number): Linha[] {
  const ordem = EQUIPES.map((_, e) => ({ e, t: TEMPOS[e][p] })).sort((a, b) => a.t - b.t);
  const melhor = ordem[0].t;
  return ordem.map((o, i) => ({
    equipe: o.e,
    tempo: o.t,
    posicao: i + 1,
    pontos: PONTOS[i],
    diferenca: o.t - melhor,
  }));
}

export const RESULTADOS = PROVAS.map((_, p) => classificacaoProva(p));

/** posicao[equipe][prova] */
export const POSICOES: number[][] = EQUIPES.map((_, e) =>
  PROVAS.map((_, p) => RESULTADOS[p].find((l) => l.equipe === e)!.posicao),
);

export type Geral = {
  equipe: number;
  pontos: number;
  tempoTotal: number;
  vitorias: number;
  podios: number;
  posicao: number;
};

export const GERAL: Geral[] = EQUIPES.map((_, e) => ({
  equipe: e,
  pontos: POSICOES[e].reduce((s, pos) => s + PONTOS[pos - 1], 0),
  tempoTotal: TEMPOS[e].reduce((s, t) => s + t, 0),
  vitorias: POSICOES[e].filter((p) => p === 1).length,
  podios: POSICOES[e].filter((p) => p <= 3).length,
  posicao: 0,
}))
  .sort((a, b) => b.pontos - a.pontos || a.tempoTotal - b.tempoTotal)
  .map((g, i) => ({ ...g, posicao: i + 1 }));

export function formatarTempo(seg: number) {
  const h = Math.floor(seg / 3600);
  const m = Math.floor((seg % 3600) / 60);
  const s = seg % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");
  return h ? `${h}:${mm}:${ss}` : `${m}:${ss}`;
}

/** duelos: em quantas provas a equipe A chegou na frente da B */
export function duelo(a: number, b: number) {
  return POSICOES[a].filter((pos, p) => pos < POSICOES[b][p]).length;
}
