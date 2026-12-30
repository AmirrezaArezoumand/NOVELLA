# NOVELLA — working rules

Persian-first (RTL), affordable-luxury jewelry commerce. Monorepo: pnpm + Turborepo.

## Layout
- `apps/storefront` Next.js App Router storefront
- `packages/utils` pure helpers (money, digits, text normalisation)
- `packages/types` shared domain types

## Commands
`pnpm install` · `pnpm dev` · `pnpm lint` · `pnpm typecheck` · `pnpm test` · `pnpm build`

## Non-negotiables
- Money is an integer in **Rial**; Toman is display only. No floating point.
- The backend is authoritative for price, stock and permissions.
- No fake reviews, trust badges, success messages or non-functional buttons.
- No secrets in Git. No production deploy without the owner's approval.
- Conventional Commits; branches `feature/*`, `fix/*`, `docs/*`, `chore/*` off `develop`.
- A task is done only when lint, typecheck, tests and build pass.
