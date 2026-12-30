# Technology compatibility (checked on npm, 2026-12-30)

| Package | Used | Note |
|---|---|---|
| Node.js | 22 LTS | Next 16 requires ≥ 20.9 |
| pnpm | 10 | |
| Next.js / React | 16.5 / 19.3 | |
| TypeScript | 5.9 | 7.x is out of the range `eslint-config-next` supports (< 6.1) |
| ESLint | 9 | kept below 10 for plugin compatibility |
| Tailwind CSS | 4.3 | CSS-first tokens |
| Vitest | 5 | |

shadcn/ui, Radix, Motion, TanStack Query, React Hook Form and next-intl are added only when a
feature needs them.
