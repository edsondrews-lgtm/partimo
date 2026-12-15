"use client";

import { CadastroEquipe, LogoTrilheiros, type Prova } from "@/components/inscricao/CadastroEquipe";

const PROVAS: Prova[] = [
  { id: "serra", nome: "Desafio Serra do Oeste", data: "07/03/2027", dia: "07", mes: "MAR", distancia: "15 km", local: "Serra do Oeste, Chapecó" },
  { id: "cachoeiras", nome: "Trilha das Cachoeiras", data: "18/04/2027", dia: "18", mes: "ABR", distancia: "21 km", local: "Parque das Cachoeiras, Xanxerê" },
  { id: "noturna", nome: "Noturna do Pinhal", data: "12/06/2027", dia: "12", mes: "JUN", distancia: "10 km", local: "Pinhal, São Miguel do Oeste" },
];

export function DemoTrilheiros() {
  return (
    <CadastroEquipe
      grupo={{ nome: "Trilheiros do Oeste", cidade: "Chapecó · SC" }}
      provas={PROVAS}
      Logo={LogoTrilheiros}
    />
  );
}
