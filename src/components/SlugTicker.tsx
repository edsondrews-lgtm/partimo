"use client";

import { useEffect, useState } from "react";

const SLUGS = ["sem-rumo", "trilha-da-serra", "corrida-da-cidade", "ocr-raiz", "noturna-10k"];

/** Mostra endereços de exemplo sendo "digitados": partimo.com.br/<grupo> */
export function SlugTicker() {
  const [indice, setIndice] = useState(0);
  const [texto, setTexto] = useState("");
  const [apagando, setApagando] = useState(false);

  useEffect(() => {
    const alvo = SLUGS[indice];
    let espera = apagando ? 35 : 75;
    if (!apagando && texto === alvo) espera = 1600;
    if (apagando && texto === "") espera = 250;

    const t = setTimeout(() => {
      if (!apagando && texto === alvo) setApagando(true);
      else if (apagando && texto === "") {
        setApagando(false);
        setIndice((i) => (i + 1) % SLUGS.length);
      } else {
        setTexto(apagando ? alvo.slice(0, texto.length - 1) : alvo.slice(0, texto.length + 1));
      }
    }, espera);
    return () => clearTimeout(t);
  }, [texto, apagando, indice]);

  return (
    <span aria-label="partimo.com.br/seu-grupo">
      <span className="text-nevoa">partimo.com.br/</span>
      <span className="text-trilha">{texto}</span>
      <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] animate-pulsa bg-trilha" />
    </span>
  );
}
