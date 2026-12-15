/**
 * Desenhos das provas: todos no mesmo traço (24×24, linha 1,8, pontas redondas),
 * na cor do texto (currentColor). Para usar dentro de outro SVG, passe x/y/size.
 */
import type { ReactNode } from "react";

const DESENHOS: Record<number, ReactNode> = {
  // 1 · Largada: tênis com linhas de velocidade
  1: (
    <>
      <path d="M4 17v-3l5-2 2-4h3l2 3.5 4.5 1.3c1 .3 1.5 1 1.5 2V17z" />
      <path d="M4 17h18" />
      <path d="M11.5 10.5l1.6.9M10.6 12.4l1.6.9" />
      <path d="M1 8h4M2 11h3" />
    </>
  ),
  // 2 · Subida: morro com araucária
  2: (
    <>
      <path d="M2 21c6-3 12-8 20-11" />
      <path d="M16 13V6" />
      <path d="M12 7.5c1.5-2.5 6.5-2.5 8 0" />
      <path d="M12.8 10.2c1.3-2 5.1-2 6.4 0" />
    </>
  ),
  // 3 · Travessia do rio: ondas com corda esticada
  3: (
    <>
      <path d="M3 5v7M21 5v7" />
      <path d="M3 7c6 4 12 4 18 0" />
      <path d="M2 16c1.7-1.3 3.3-1.3 5 0s3.3 1.3 5 0 3.3-1.3 5 0 3.3 1.3 5 0" />
      <path d="M2 20c1.7-1.3 3.3-1.3 5 0s3.3 1.3 5 0 3.3-1.3 5 0 3.3 1.3 5 0" />
    </>
  ),
  // 4 · Tiro ao alvo: alvo com flecha perto do centro
  4: (
    <>
      <circle cx="10" cy="14" r="8" />
      <circle cx="10" cy="14" r="4.5" />
      <circle cx="10" cy="14" r="1.2" fill="currentColor" />
      <path d="M11 13L20.5 3.5" />
      <path d="M18 3l2.5.5.5 2.5M19.8 1.6l2.2.4.4 2.2" />
    </>
  ),
  // 5 · Lamaçal: bota afundando com respingos
  5: (
    <>
      <path d="M8 3h5v8.5l5.5 2.3c.9.4 1.5 1.2 1.5 2.2V18H8z" />
      <path d="M2 21c3-1.5 17-1.5 20 0" />
      <path d="M4.5 16.5l-1-1.5M3.5 19l-2-.5M21.5 16l1.3-1.2" />
      <path d="M8 6.5h5" />
    </>
  ),
  // 6 · Paredão: corda e mosquetão
  6: (
    <>
      <path d="M7 2c-2.5 3 2.5 5 0 8s2.5 5 0 8-1 4 0 4" />
      <rect x="13" y="6" width="7.5" height="13" rx="3.75" />
      <path d="M13 10.5v4" stroke="#0a0a0a" strokeWidth="3" />
      <path d="M14.3 10l1.2 4.5" />
    </>
  ),
  // 7 · Carga de pneus: pneu com cravos
  7: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" />
    </>
  ),
  // 8 · Mata fechada: bússola
  8: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 5.5l2.6 6.5L12 18.5 9.4 12z" />
      <path d="M12 5.5l2.6 6.5H9.4z" fill="currentColor" />
      <path d="M12 2.5v1.5M12 20v1.5M2.5 12H4M20 12h1.5" />
    </>
  ),
  // 9 · Escada da cascata: degraus de pedra e queda d'água
  9: (
    <>
      <path d="M2 21h4v-3.5h4V14h4v-3.5h4V7" />
      <path d="M19.5 2v9M22 2v12" />
      <path d="M17 17c.8.6 1.7.6 2.5 0s1.7-.6 2.5 0" />
    </>
  ),
  // 10 · Chegada: bandeira quadriculada
  10: (
    <>
      <path d="M5 22V3" />
      <path d="M5 4h14v9H5" />
      <path d="M5 4h3.5v3H5zM12 4h3.5v3H12zM8.5 7H12v3H8.5zM15.5 7H19v3h-3.5zM5 10h3.5v3H5zM12 10h3.5v3H12z" fill="currentColor" />
    </>
  ),
};

type Props = { id: number; className?: string; x?: number; y?: number; size?: number; titulo?: string };

export function IconeProva({ id, className, x, y, size, titulo }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      x={x}
      y={y}
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={titulo ? undefined : true}
      role={titulo ? "img" : undefined}
    >
      {titulo && <title>{titulo}</title>}
      {DESENHOS[id]}
    </svg>
  );
}
