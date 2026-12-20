# Cove Dental website

Next.js 16 app. Read `../plan.md` first.

```bash
pnpm install
cp .env.example .env.local   # optional: safe defaults apply outside production
pnpm dev                     # http://localhost:3000
pnpm check                   # lint, types, unit tests
pnpm build && pnpm test:e2e  # end-to-end tests
pnpm check:launch            # fails while placeholder content remains
```
