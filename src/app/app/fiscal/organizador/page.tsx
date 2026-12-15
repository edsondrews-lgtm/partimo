import type { Metadata } from "next";
import { Organizador } from "./Organizador";

export const metadata: Metadata = {
  title: "Central da organização · Grande Trilha do Oeste 2027 · Partimo",
  description: "Demonstração: os postos dos fiscais chegando em tempo real e a publicação do resultado.",
  robots: { index: false },
};

export default function Pagina() {
  return <Organizador />;
}
