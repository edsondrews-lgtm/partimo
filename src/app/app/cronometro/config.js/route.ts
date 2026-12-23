/** Entrega ao /app/cronometro o endereço e a chave pública do Supabase (as duas podem ficar no navegador). */
export function GET() {
  const banco = {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    chave: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "",
  };
  return new Response(`window.PARTIMO_BANCO=${JSON.stringify(banco).replace(/</g, "\\u003c")};`, {
    headers: { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "public, max-age=60" },
  });
}
