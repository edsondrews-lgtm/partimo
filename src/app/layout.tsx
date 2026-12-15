import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";

const titulo = Bricolage_Grotesque({
  variable: "--font-titulo",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

const corpo = Inter({
  variable: "--font-corpo",
  subsets: ["latin"],
});

const url = process.env.APP_URL ?? "https://partimo.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: "Partimo · Inscrições para corridas, trilhas e OCR",
  description:
    "Plataforma para organizadores de corridas de rua, trilhas e OCR: página própria do evento, inscrição completa, pagamento por Pix e cartão, loja, número de peito, cronômetro e resultados.",
  openGraph: {
    title: "Partimo · Sua prova começa aqui",
    description:
      "Inscrições, pagamentos, cronômetro e resultados de corridas de rua, trilhas e OCR numa só plataforma.",
    locale: "pt_BR",
    type: "website",
    siteName: "Partimo",
  },
};

export const viewport: Viewport = {
  themeColor: "#0E1220",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${corpo.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
