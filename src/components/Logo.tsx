type Props = {
  className?: string;
  /** "escuro" para fundos escuros (texto claro), "claro" para fundos claros */
  tema?: "claro" | "escuro";
  /** Mostra só o símbolo, sem o nome */
  simbolo?: boolean;
};

/**
 * Símbolo da Partimo: um "P" desenhado como um percurso.
 * A haste é a reta de largada, a curva é o trajeto e o ponto é a chegada.
 */
export function Simbolo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="partimo-rota" x1="14" y1="44" x2="36" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FF5B2E" />
          <stop offset="0.55" stopColor="#FF8A3D" />
          <stop offset="1" stopColor="#C8F25A" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="#0E1220" />
      <path
        d="M15 39V15.5a3.5 3.5 0 0 1 3.5-3.5H26a9.5 9.5 0 0 1 0 19h-4"
        stroke="url(#partimo-rota)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="21.5" cy="31" r="3.6" fill="#C8F25A" />
      <path d="M11 39h8" stroke="#F6F1E9" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="2 2.4" />
    </svg>
  );
}

export function Logo({ className, tema = "claro", simbolo = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <Simbolo className="h-9 w-9 shrink-0" />
      {!simbolo && (
        <span
          className={`font-display text-[1.6rem] leading-none font-extrabold tracking-tight ${
            tema === "escuro" ? "text-areia" : "text-ink"
          }`}
        >
          partimo<span className="text-largada">.</span>
        </span>
      )}
      <span className="sr-only">Partimo</span>
    </span>
  );
}
