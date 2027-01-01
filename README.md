# Burger House

Site de hamburgueria com cardápio online, carrinho e pedido pelo WhatsApp, refeito em **React + TypeScript + Vite**.

## Como rodar localmente

```bash
cd devburguer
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

- Visual vermelho, mostarda e creme.
- Cardápio com 8 hambúrgueres e 2 bebidas, mesmos nomes, descrições e preços da versão atual.
- Busca e filtro por categoria (Todos, Hambúrgueres, Bebidas).
- Carrinho lateral com quantidades, total, nome, endereço, pagamento e observação.
- Pedido formatado para WhatsApp.
- Horário Seg a Dom, das 18h às 22h, com status aberto/fechado.
- Endereço fictício: Av. Principal, 345 — Ribeirão Preto/SP.

## WhatsApp da loja

O número em `src/data/menu.ts` (`WHATSAPP_LOJA`) é de exemplo. Troque pelo número real da loja, com DDI + DDD e só números, para ativar o envio.

## Estrutura

- `src/App.tsx` — página principal e estado do carrinho.
- `src/components/` — cabeçalho, hero, cardápio, card de produto e carrinho.
- `src/data/menu.ts` — cardápio, preços, horário e WhatsApp.
- `assets/` — fotos dos produtos (copiadas para o build por `scripts/copy-assets.mjs`).
- `devburguer.html` — versão HTML anterior, mantida como backup.

Site criado por Alexandre. © 2026 Alexandre.
