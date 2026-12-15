# Guilhas Carnes & Assados · Portfolio demo

A responsive butcher shop storefront built with Next.js, React and TypeScript. Explore an interactive beef cut map, compare prices by weight and try the checkout in Brazilian Portuguese.

> [!NOTE]
> **Projeto demonstrativo de portfólio.** Os preços são ilustrativos. Nenhum pedido é enviado ao açougue e não há cobrança nem coleta de dados pessoais no checkout.

[Portfolio](https://guilhermerech.com.br) · [LinkedIn](https://www.linkedin.com/in/guilherme-pasquali-rech-446a92355) · [Run locally](#run-locally)

![Guilhas Carnes & Assados](public/images/og-image.jpg)

## Try the demo

1. Select a region on the beef cut map or search for **picanha** in the catalog.
2. Open a product to see its price per kilogram, average weight and estimated price per piece.
3. Add it to the cart, change the quantity and review the estimated total.
4. Select **Continuar** and then **Concluir pedido**. The demo displays **“Seu pedido foi concluído!”** and clears the cart without sending an order or processing a payment.

## How it works

- **Catalog** — Search by product, brand or cut. Category filters and product pages use the same [local JSON catalog](data/products.json).
- **Pricing** — A 900 g cut at R$ 118,30/kg has an estimated price of R$ 106,47. Products sold by unit use a fixed price.
- **Cart** — Only product IDs and quantities are saved in browser local storage. Prices come from the catalog.
- **Interface** — Next.js 16 App Router, React 19, TypeScript and Tailwind CSS 4, with local fonts and WebP photos.

## Run locally

Use Node.js 20.9 or later and npm. No database or payment credentials are required.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` to check the code and `npm run build` to validate the catalog and generate the production build.

<details>
<summary>Guia técnico em português · Como editar o catálogo</summary>

## Onde fica cada coisa

| O quê | Onde |
| --- | --- |
| Produtos | `data/products.json` |
| Fotos dos produtos | `public/images/products/<id>.webp` |
| Identidade e URL da demo | `lib/site.ts` |
| Leitura e validação do catálogo | `lib/products.ts` |
| Mapa de cortes do boi (regiões e desenho) | `lib/cuts.ts`, `app/components/cut-map.tsx` |
| Cálculo do pedido | `lib/order.ts` |
| Carrinho (localStorage, só id + quantidade) | `app/cart-context.tsx` |

## Editar o catálogo

Exemplo de produto em `data/products.json`

```json
{
  "id": "picanha",
  "slug": "picanha",
  "name": "Picanha",
  "brand": "Apebrun",
  "category": "Bovinos",
  "subcategory": "Churrasco",
  "cut": "picanha",
  "description": null,
  "saleType": "weight",
  "pricePerKgCents": 11830,
  "avgWeightGrams": 900,
  "priceCents": 10647,
  "image": "/images/products/picanha.webp",
  "available": true,
  "featured": false,
  "sortOrder": 0
}
```

- **Valores em centavos inteiros** (R$ 118,30 → `11830`). Nada de casas decimais.
- `saleType`: `"weight"` para produtos vendidos por peso (o site mostra preço/kg e um valor *estimado*); `"unit"` para preço fixo (ex.: carvão).
- `priceCents`: valor por unidade — estimado para `weight` (preço/kg × peso médio), fixo para `unit`.
- `slug` vira a URL: `/produtos/picanha`. Use só letras minúsculas, números e hífen.
- `category` e `subcategory` geram os filtros automaticamente — basta escrever igual nos produtos.
- `cut`: parte do boi no mapa de cortes (`dianteiro`, `contrafile`, `costela`, `file-mignon`, `vazio`, `alcatra`, `picanha`, `traseiro`) ou `null` para produtos fora do mapa (suínos, carvão, carne moída). As regiões e o desenho ficam em `lib/cuts.ts`.
- `available: false` mantém o produto visível como "Indisponível", sem botão de compra.
- `featured: true` coloca o produto em "Em destaque" na home (sem nenhum marcado, aparecem os primeiros com foto).
- Foto: salve um `.webp` (ou converta) em `public/images/products/` com o mesmo `id`. Sem foto, o site mostra o símbolo da marca.

O build falha com uma mensagem clara se algum campo estiver errado.

</details>
