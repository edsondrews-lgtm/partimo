import type { Metadata } from "next";
import { DemoTrilheiros } from "./Demo";

export const metadata: Metadata = {
  title: "Trilheiros do Oeste · Inscrição de equipe · Partimo",
  description: "Demonstração do cadastro de equipes de trilha na Partimo.",
  robots: { index: false },
};

export default function Pagina() {
  return <DemoTrilheiros />;
}
