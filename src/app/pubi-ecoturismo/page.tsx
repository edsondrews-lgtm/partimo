import type { Metadata } from "next";
import { GrupoPubi } from "./Grupo";

export const metadata: Metadata = {
  title: "PUBI Ecoturismo · Barra Bonita - SC · Inscrição de equipes",
  description: "Trilhas, canoagem, competições e gastronomia em Barra Bonita (SC). Inscreva sua equipe.",
  robots: { index: false },
};

export default function Pagina() {
  return <GrupoPubi />;
}
