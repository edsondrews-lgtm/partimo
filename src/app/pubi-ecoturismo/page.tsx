import type { Metadata } from "next";
import { PaginaGrupo, type DadosGrupo } from "@/components/grupo/PaginaGrupo";

const pasta = "/grupos/pubi-ecoturismo";

// Datas e valores ainda não confirmados pelo grupo.
const dados: DadosGrupo = {
  slug: "pubi-ecoturismo",
  nome: "PUBI Ecoturismo",
  sigla: "PUBI",
  cor: "#1F4FA3",
  instagram: "pubiecoturismo",
  chamada: "Barra Bonita, SC",
  titulo: "Trilha, rio e equipe.",
  subtitulo: "Competições, canoagem, trilhas e gastronomia no oeste catarinense.",
  capa: `${pasta}/capa.jpg`,
  sobre: [
    "A PUBI organiza provas de trilha e canoagem em Barra Bonita. Já foram quatro edições da Trilha PUBI, e a quinta está chegando.",
    "Vem aí também o 1º Circuito de Canoagem.",
  ],
  fatos: [
    { rotulo: "Local", valor: "Barra Bonita - SC" },
    { rotulo: "Próximas provas", valor: "5ª Trilha PUBI e 1º Circuito de Canoagem" },
    { rotulo: "Datas", valor: "A confirmar" },
    { rotulo: "Formato", valor: "Por equipes" },
  ],
  fotos: [
    { src: `${pasta}/equipe.jpg`, legenda: "Equipe reunida antes da largada" },
    { src: `${pasta}/rio.jpg`, legenda: "Amanhecer na água" },
    { src: `${pasta}/mirante.jpg`, legenda: "No alto do mirante" },
  ],
  provas: [
    { id: "trilha-5", nome: "5ª Trilha PUBI", data: "Data a confirmar", dia: "5ª", mes: "EDIÇÃO", distancia: "Trilha", local: "Barra Bonita - SC" },
    { id: "canoagem-1", nome: "1º Circuito de Canoagem", data: "Data a confirmar", dia: "1º", mes: "CIRCUITO", distancia: "Canoagem", local: "Barra Bonita - SC" },
  ],
  valorEquipe: 1000,
  perguntas: [
    { p: "Quando são as provas?", r: "As datas saem no Instagram @pubiecoturismo." },
    { p: "O valor é por pessoa?", r: "Não. É um valor por equipe, pago uma vez pelo responsável." },
    { p: "Os integrantes pagam alguma coisa?", r: "Não. Só completam os dados e assinam o termo pelo link do e-mail." },
    { p: "Menor de idade pode participar?", r: "Pode. O termo vai para o e-mail do pai ou da mãe." },
  ],
};

export const metadata: Metadata = {
  title: "PUBI Ecoturismo · Barra Bonita - SC",
  description: dados.subtitulo,
  robots: { index: false },
};

export default function Pagina() {
  return <PaginaGrupo dados={dados} />;
}
