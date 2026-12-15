import type { Metadata } from "next";
import { Resultados } from "./Resultados";

export const metadata: Metadata = {
  title: "Resultados · Grande Trilha do Oeste 2027 · Partimo",
  description: "Pódio, mapa do percurso e desempenho de cada equipe nas 10 provas.",
  robots: { index: false },
};

export default function Pagina() {
  return <Resultados />;
}
