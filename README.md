# Burger House

Site de hamburgueria com cardápio online, sacola e pedido pelo WhatsApp, em **React + TypeScript + Vite**.

Site no ar: https://devburguer-ebon.vercel.app

## Como rodar localmente

```bash
npm install
npm run dev
```

Depois abra o endereço que o Vite mostrar no terminal (normalmente `http://localhost:5173`).

Para gerar a versão de produção localmente:

```bash
npm run build
npm run preview
```

## O que tem no site

- Visual novo escuro com vermelho e mostarda: topbar escura com selo “Feito com React”, hero “Burger de verdade, sem frescura”, marquee vermelha e cards claros com tag.
- Cardápio com 8 hambúrgueres e 2 bebidas, com nomes, descrições, preços e fotos.
- Busca e filtro por categoria.
- Banner de destaque, passos de como pedir e faixa de informações.
- Sacola lateral com quantidades, total, nome, endereço, pagamento e observação, com toast ao adicionar item.
- Pedido formatado para WhatsApp.
- Horário todos os dias, das 18h às 22h, com status aberto/fechado.
- Endereço fictício: Av. Principal, 345 — Ribeirão Preto/SP.

## WhatsApp da loja

O número em `src/data/menu.ts` (`WHATSAPP_LOJA`) é de exemplo. Troque pelo número real da loja, com DDI + DDD e só números, para ativar o envio.

## Estrutura

- `src/App.tsx` — página principal e estado da sacola.
- `src/components/` — cabeçalho, hero, cardápio, card de produto e sacola.
- `src/data/menu.ts` — cardápio, preços, horário e WhatsApp.
- `assets/` — fotos dos produtos (copiadas para o build por `scripts/copy-assets.mjs`).
- `devburguer.html` — versão HTML anterior, mantida como backup.

Site criado por Alexandre. © 2026 Alexandre.
