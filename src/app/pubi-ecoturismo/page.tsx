import type { Metadata } from "next";
import { PaginaEvento, type DadosEvento } from "@/components/grupo/PaginaEvento";

// Fotos do Instagram @pubiecoturismo. Datas e valor ainda não confirmados pelo grupo.
const dados: DadosEvento = {
  nome: "PUBI Ecoturismo",
  titulo: "5ª Trilha PUBI",
  cor: "#2F80ED",
  corTexto: "#FFFFFF",
  instagram: "pubiecoturismo",
  data: "Data a confirmar",
  local: "Barra Bonita – SC",
  formato: "Trilha e canoagem por equipes",
  fotos: ["/grupos/pubi-ecoturismo/1.jpg", "/grupos/pubi-ecoturismo/2.jpg", "/grupos/pubi-ecoturismo/3.jpg"],
  sobre: "Competições, canoagem, trilhas e gastronomia em Barra Bonita. Quatro edições da Trilha PUBI já foram, e vem aí a quinta.",
  provas: [
    { id: "trilha-5", nome: "5ª Trilha PUBI", data: "A confirmar", dia: "5ª", mes: "EDIÇÃO", distancia: "Trilha", local: "Barra Bonita – SC", descricao: "Trilha por equipes no interior de Barra Bonita." },
    { id: "canoagem-1", nome: "1º Circuito de Canoagem", data: "A confirmar", dia: "1º", mes: "CIRCUITO", distancia: "Canoagem", local: "Barra Bonita – SC", descricao: "A estreia do circuito de canoagem da PUBI." },
  ],
  valorEquipe: 1000,
  perguntas: [
    { p: "Quando são as provas?", r: "As datas saem no Instagram @pubiecoturismo." },
    { p: "O valor é por pessoa?", r: "Não. É por equipe, pago uma vez pelo responsável." },
    { p: "Os integrantes pagam alguma coisa?", r: "Não. Só completam os dados e assinam o termo pelo link do e-mail." },
    { p: "Menor de idade pode participar?", r: "Pode. O termo vai para o e-mail do pai ou da mãe." },
  ],
};

export const metadata: Metadata = {
  title: "PUBI Ecoturismo · Barra Bonita – SC",
  description: dados.sobre,
  robots: { index: false },
};

export default function Pagina() {
  return <PaginaEvento dados={dados} />;
}
