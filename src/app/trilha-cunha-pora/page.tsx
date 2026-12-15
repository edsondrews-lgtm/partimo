import type { Metadata } from "next";
import { EventoCunhaPora } from "./Evento";

export const metadata: Metadata = {
  title: "Trilha Rústica Cunha Porã · 24/01/2027 · Inscrição de equipes",
  description:
    "Traga a sua equipe! Trilha Rústica Cunha Porã, 24 de janeiro de 2027, Cunha Porã (SC). Inscrição por equipe: R$ 1.000,00.",
  robots: { index: false },
};

export default function Pagina() {
  return <EventoCunhaPora />;
}
