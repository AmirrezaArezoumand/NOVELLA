# Architecture

## Project overview
NOVELLA sells fashion jewelry and accessories in Iran, B2C first, with later wholesale,
POS and multi-branch modules. Marketplace / multi-vendor is out of scope.

## Shape: modular monolith
```
storefront (Next.js) ─┐
admin (Next.js)      ─┼─► api (NestJS, REST /v1) ─► PostgreSQL
                      ┘            │                Redis ─► BullMQ workers
                                   └─► S3-compatible storage
```
API modules: identity, catalog, pricing, inventory, cart, order, payment, shipping, content.
Modules talk through exported services, never through each other's tables.

## Decisions
1. Server-rendered public pages; client components only for interaction.
2. The storefront reads the catalogue through one module (`src/lib/catalog.ts`), so the
   demo data can be swapped for API calls without touching pages.
3. Guest cart and wishlist live in the browser until the API exists. Stored prices are never
   trusted: lines keep product and variant ids only and are re-priced from the catalogue.
4. Vercel hosts storefront previews. Production target remains a Linux VPS (spec §07);
   a long-running NestJS API, PostgreSQL and Redis are planned there.
