import type { Metadata } from "next";
import { PaginaGrupo, type DadosGrupo } from "@/components/grupo/PaginaGrupo";

// Sem fotos ainda: o perfil @trilhacunhapora só tem cartazes.
// Quando chegarem, salvar em /public/grupos/trilha-cunha-pora/ e preencher capa e fotos.
const dados: DadosGrupo = {
  slug: "trilha-cunha-pora",
  nome: "Trilha Cunha Porã",
  sigla: "TCP",
  cor: "#C9341F",
  instagram: "trilhacunhapora",
  chamada: "24 de janeiro de 2027 · Cunha Porã - SC",
  titulo: "Trilha Rústica Cunha Porã",
  subtitulo: "Uma equipe. Um desafio. Uma grande aventura.",
  sobre: [
    "Reúna sua equipe para um dia de trilha no interior de Cunha Porã.",
    "Aventura, superação, natureza e confraternização no mesmo percurso.",
  ],
  fatos: [
    { rotulo: "Data", valor: "Domingo, 24/01/2027" },
    { rotulo: "Local", valor: "Cunha Porã - SC" },
    { rotulo: "Formato", valor: "Por equipes" },
  ],
  fotos: [],
  provas: [
    { id: "cunha-pora-2027", nome: "Trilha Rústica Cunha Porã", data: "24/01/2027", dia: "24", mes: "JAN", distancia: "Por equipes", local: "Cunha Porã - SC" },
  ],
  valorEquipe: 1000,
  perguntas: [
    { p: "O valor é por pessoa?", r: "Não. É um valor por equipe, pago uma vez pelo responsável." },
    { p: "Os integrantes pagam alguma coisa?", r: "Não. Só completam os dados e assinam o termo pelo link do e-mail." },
    { p: "Menor de idade pode participar?", r: "Pode. O termo vai para o e-mail do pai ou da mãe." },
    { p: "Percurso, horário e kit?", r: "A organização divulga no Instagram @trilhacunhapora." },
  ],
};

export const metadata: Metadata = {
  title: "Trilha Rústica Cunha Porã · 24/01/2027",
  description: dados.subtitulo,
  robots: { index: false },
};

export default function Pagina() {
  return <PaginaGrupo dados={dados} />;
}
