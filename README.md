# Partimo

Plataforma de inscrições para **corridas de rua, trilhas e OCR**: página própria para cada grupo organizador
(`partimo.com.br/<grupo>`), inscrição completa, pagamento, loja, número de peito, cronômetro e resultados.

Esta primeira versão é a **página inicial institucional**.

## Tecnologia

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Supabase (`@supabase/ssr`), já instalado e pronto em `src/lib/supabase/` (ainda não usado pela página)
- Hospedagem: Vercel

> Next 16 tem mudanças grandes em relação a versões antigas: leia `AGENTS.md` e `node_modules/next/dist/docs/` antes de mexer.

## Rodar no computador

```bash
npm install
cp .env.example .env.local   # opcional por enquanto
npm run dev                  # http://localhost:3000
```

Outros comandos: `npm run build` · `npm run lint` · `npx tsc --noEmit -p .`

## Identidade visual

| Nome | Cor | Uso |
|---|---|---|
| ink | `#0E1220` | fundo escuro, textos |
| largada | `#FF5B2E` | ação principal, corrida de rua |
| trilha | `#C8F25A` | destaques, confirmações, trilha |
| obstáculo | `#8B6CFF` | OCR |
| areia | `#F6F1E9` | fundo claro |

Logo: `src/components/Logo.tsx` e `src/app/icon.svg` (um "P" desenhado como percurso: haste = largada, curva = trajeto, ponto = chegada).
Fontes: Bricolage Grotesque (títulos) e Inter (texto).

## Segredos

Nunca faça commit de `.env.local`. Os valores ficam só na Vercel (Settings → Environment Variables) e no seu computador.
O modelo com os nomes das variáveis está em `.env.example`.

## Cronometragem por câmera (`/app/cronometro`)

Celulares na chegada leem o QR do número de peito e o painel mostra posição e tempo ao vivo.
Os arquivos ficam em `public/cronometro/` (página estática, sem React):

- `index.html`: painel (`#painel`), câmera (`#camera`) e guia (`#guia`)
- `chegada.js`: calcula o instante em que cada número cruza a linha
- `leitor.js`: leitor de QR (ZXing), gerado no repositório `corrida`
- `banco.js`: login, código da corrida e ligação com o Supabase

Sem as variáveis do Supabase, a página abre em modo de teste: painel e câmera funcionam no mesmo navegador, sem login.

Para ligar:

1. Rode `supabase/cronometro.sql` no SQL Editor do Supabase.
2. Em Authentication, crie o usuário do organizador e desative o cadastro de novos usuários.
3. Preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` na Vercel e publique de novo.

O painel pede login. Os celulares entram pelo QR, que leva um código secreto; trocar o código no painel derruba os QRs antigos.
