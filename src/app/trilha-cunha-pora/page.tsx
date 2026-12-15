import type { Metadata } from "next";
import { PaginaEvento, type DadosEvento } from "@/components/grupo/PaginaEvento";

// Sem fotos ainda (o Instagram @trilhacunhapora só tem cartazes).
// Quando chegarem, salvar em /public/grupos/trilha-cunha-pora/ e listar em "fotos".
const dados: DadosEvento = {
  nome: "Trilha Cunha Porã",
  titulo: "Trilha Rústica Cunha Porã",
  cor: "#FFD21F",
  corTexto: "#000000",
  instagram: "trilhacunhapora",
  data: "24 de janeiro de 2027 (domingo)",
  local: "Cunha Porã – SC",
  formato: "Trilha rústica por equipes",
  fotos: [],
  sobre: "Traga a sua equipe e venha participar de mais um desafio. Aventura, superação, natureza e confraternização.",
  provas: [
    { id: "cunha-pora-2027", nome: "Trilha Rústica", data: "24/01/2027", dia: "24", mes: "JAN", distancia: "Por equipes", local: "Cunha Porã – SC", descricao: "Uma equipe. Um desafio. Uma grande aventura." },
  ],
  valorEquipe: 1000,
  perguntas: [
    { p: "O valor é por pessoa?", r: "Não. É por equipe, pago uma vez pelo responsável." },
    { p: "Os integrantes pagam alguma coisa?", r: "Não. Só completam os dados e assinam o termo pelo link do e-mail." },
    { p: "Menor de idade pode participar?", r: "Pode. O termo vai para o e-mail do pai ou da mãe." },
    { p: "Percurso, horário e kit?", r: "A organização divulga no Instagram @trilhacunhapora." },
  ],
};

export const metadata: Metadata = {
  title: "Trilha Rústica Cunha Porã · 24/01/2027",
  description: dados.sobre,
  robots: { index: false },
};

export default function Pagina() {
  return <PaginaEvento dados={dados} />;
}
