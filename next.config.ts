import type { NextConfig } from "next";

const cabecalhosDeSeguranca = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: cabecalhosDeSeguranca },
      // só a cronometragem pode usar a câmera
      {
        source: "/app/cronometro",
        headers: [{ key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" }],
      },
    ];
  },
  async rewrites() {
    // página estática em public/cronometro (câmera, leitor de QR e painel)
    return [{ source: "/app/cronometro", destination: "/cronometro/index.html" }];
  },
};

export default nextConfig;
