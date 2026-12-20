# Deviations from plan.md

| Area | Plan said | What was done | Why |
| --- | --- | --- | --- |
| Git | One branch per phase | One branch, `feat-nextjs-site`, one commit per phase | New local repo with nothing to merge into; stacked branches would add noise |
| Versions | Next 16.2.x | Pinned `~16.2.12`, React `~19.2.4`, TypeScript `~5.9` | Next 16.5 and TypeScript 7 exist but are outside the plan and the owner's day-to-day stack |
| Env | Every variable required | Safe defaults outside `VERCEL_ENV=production`; production is fully strict | CI, previews and a fresh checkout run without secrets; production guards are unchanged |
| Headers | HSTS and `upgrade-insecure-requests` always | Only on deployed builds (`VERCEL=1`) | They break `http://localhost` in WebKit, including the e2e tests |
