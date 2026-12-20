# Deviations from plan.md

| Area | Plan said | What was done | Why |
| --- | --- | --- | --- |
| Git | One branch and commit per phase | One branch, `feat-nextjs-site`; the site is one commit, its browser tests and notes another | New local repo with nothing to merge into. Typed routes make a half-built set of pages fail the type check, so phases do not commit cleanly on their own |
| Versions | Next 16.2.x | Pinned `~16.2.12`, React `~19.2.4`, TypeScript `~5.9` | Next 16.5 and TypeScript 7 exist but are outside the plan and the owner's day-to-day stack |
| Env | Every variable required | Safe defaults outside `VERCEL_ENV=production`; production is fully strict | CI, previews and a fresh checkout run without secrets; production guards are unchanged |
| Headers | HSTS and `upgrade-insecure-requests` always | Only on deployed builds (`VERCEL=1`) | They break `http://localhost` in WebKit, including the e2e tests |
| Booking form | `<form action={formAction}>` with hidden inputs | `onSubmit` sends the form in a transition; choices are added from state | React resets a form after an `action`, which visually unticks checkboxes and radios; a patient must not lose what they entered |
| Honeypot | Field named `company` | Named `hp_field` | Browser autofill fills fields called "company", which would silently drop a real patient's request |
| Booking errors | `aria-invalid` on every radio in a group | Only `aria-describedby` on radios | ARIA 1.2 does not support `aria-invalid` on a radio; the error is still read |
| Booking steps | Unreached step titles at 40% ink | 50% | 40% fails contrast for large text |
| Email provider | Resend | Brevo | Asked for by the owner. Brevo has no idempotency key, so a retried send can arrive twice |
| Acknowledgement email | Greets by first name | Only if it is a plain name, otherwise "Thanks." | The address is typed by the sender, so the form must not be able to mail someone a link |
| Banned words | No "best" or "promise" wording (11.6) | Two approved phrases are allowed: "do our best" and Dr Okafor's quote "The best dentistry is the kind nobody notices" | Kept from the approved prototype. **The practice's Ahpra review should confirm both** |
| Dentist page | "Principal dentist, general dentist" | "Principal dentist" | Read as a stutter; "General dentist" is stated under Registration |
| Reduced motion | Transitions cut to 0.01ms | Cut to 0s | Any duration makes size changes apply late, which mis-sized the footer wordmark |
| Dev tooling | `(dev)/kitchen-sink` page | Not built | The screenshot tool (`e2e/parity.spec.ts`) covered the design review |
| Confirmation copy | Prototype's "next steps" | Kept | **The practice must confirm** the reminder, the health form and the Level B1 parking code exist |
| Returning to `/book` | Next keeps the form's state, so a half-filled one survives | It does, and a later link that carries a choice (a slot, a treatment) is applied on top; typed details stay | Without this a slot picked on the home page was silently ignored |
| Closures | Supplied by the practice (empty list) | NSW public holidays for summer 2026–27 as a stand-in | The site offered bookings on Christmas Day. **The practice must confirm and extend the list** |
| Slot links | `aria-label="Book Monday 21 December at 10:00am"` | Visible text plus a hidden "Book" | An accessible name must contain the visible words (WCAG 2.5.3) |
| Lighthouse | Budgets on three routes | As planned, without the SEO score | Builds outside production are blocked from search engines on purpose |
| Lighthouse throttling | Not specified | Applied for real (`devtools`), not simulated | Simulated runs in the CI tool put largest paint at 3.1–4.1s; real throttling measures 1.5–1.8s |
