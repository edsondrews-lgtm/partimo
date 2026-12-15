import type { Metadata } from "next";
import { Fiscal } from "./Fiscal";

export const metadata: Metadata = {
  title: "Painel do fiscal · Grande Trilha do Oeste 2027 · Partimo",
  description: "Demonstração do app do fiscal de prova: largada, chegada e funcionamento sem internet.",
  robots: { index: false },
};

export default function Pagina() {
  return <Fiscal />;
}
