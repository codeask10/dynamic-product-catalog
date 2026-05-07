# CatalogX

A dynamic product catalog built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**. Products and categories are fully data-driven — add a new entry to the data files and everything updates automatically.

## Features

- Grouped catalog by category with scroll-responsive layout
- Product detail page with specs, breadcrumb, and recommended products
- Context-driven architecture — all data flows through a single `CatalogProvider`
- Statically generated product routes via `generateStaticParams`
- Responsive design with mobile horizontal scroll and desktop grid

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| State | React Context + `useMemo` |

## Project Structure

```
data/          → products and category config (single source of truth)
types/         → shared TypeScript interfaces
utils/         → pure functions (slugify, grouping, filtering)
context/       → CatalogContext — exposes all data and lookups app-wide
components/    → Navbar, ProductCard, CategorySection, RecommendedProducts
app/           → Home page, product detail page, loading and 404 states
```

## Getting Started

```bash
npm install
npm run dev
```

Open [product-catalog](https://dynamic-product-catalog.vercel.app).

## Adding Data

**New product** — add an object to `data/products.ts`:
```ts
{ itemname: "Product Name", category: "Cars", image: "...", itemprops: [...] }
```

**New category** — add an entry to `data/categories.ts` with a `key`, `title`, `subtitle`, and `style`. The nav, hero pills, section headers, and recommended sections all derive from it automatically.
