# Cove Dental: build plan (Next.js 16, no database)

This is the complete plan for turning the approved HTML prototype into the production website. It is written so that any engineer or coding model can build the site to the same quality without having been part of the design conversations. Read it top to bottom once before writing code, then work through the phases in section 22 in order.

---

## 0. How to use this plan

### 0.1 Sources of truth, in order of precedence

1. **This plan.** Where it changes something from the prototype, the plan wins (every intentional change is listed in section 3).
2. **The prototype**, `prototype/` (open `prototype/index.html`, `book.html`, `privacy.html` directly in Chrome; no server needed). It is the source of truth for **layout, copy, spacing, colour, motion timings and interaction behaviour**. When this plan says "port X", open the prototype file, find the selector or markup, and reproduce it exactly.
   - `prototype/styles.css`: all shared styles and motion values.
   - `prototype/book.css`, `prototype/book.js`: booking page.
   - `prototype/site.js`: header, menu, reveals, footer light.
   - `prototype/home.js`: hero video, treatments timer, before/after slider, studio gallery, parallax.
   - `prototype/mock-data.js`: visit types, fees, mock schedule.
   - `prototype/SOURCES.md`: photo and video credits (all placeholder stock).
3. **`PRODUCT.md`**: who the site is for, compliance constraints, brand commitments.
4. **`DESIGN.md`**: design-system rationale and named rules. **Parts are stale** (see 0.3); where it disagrees with the prototype, the prototype wins.
5. **The user's global rules** (`~/.claude/CLAUDE.md`), restated in section 2. They are hard rules and override any "convenient" pattern from documentation or training data.

### 0.2 Rules for whoever implements this

- **Read the Next.js docs bundled in `node_modules/next/dist/docs/` before writing any Next.js code.** Next.js 16 changed caching, image props, linting and middleware. Training data is out of date; the bundled docs match the installed version. `create-next-app` writes an `AGENTS.md` that says the same: keep it.
- **Never invent clinical claims, prices, credentials, durations, health-fund facts or legal text.** If content is missing, use the placeholder content from the prototype, mark it as placeholder (section 11.4), and add the gap to section 25 (questions for the practice).
- **Match the prototype before improving it.** Port first, compare side by side (section 21.6), then apply the listed improvements. Do not "modernise" the look.
- **Verify by looking.** After each task, screenshot the page at 390px and 1440px wide and compare it with the prototype at the same widths. Check keyboard use and reduced motion. Batch fixes, then look again.
- **One task, one commit** (when the user has authorised commits). Never push, open a PR or deploy unless asked.
- **When something in this plan is impossible or wrong** (an API changed, a value doesn't work), stop and write down why in `docs/decisions.md` with the alternative you chose. Do not silently diverge.

### 0.3 Known stale parts of DESIGN.md (the prototype is right)

| DESIGN.md says | Actual design (prototype) |
| --- | --- |
| Footer is charcoal | Footer is `navy-deep` with a moving champagne light beam and a giant cropped "Cove" wordmark |
| Treatment list: hover dims names, image follows the cursor | Treatments are a "feature section": numbered accordion rows on the left, a sticky 4:5 photo on the right, a slow 7s auto-advance with a gold progress line, pause/play control |
| Dentist portrait has an offset gold frame | Portrait has a solid navy `photo-tag` label; credentials are a 2-column `dl`; a "Training & career" timeline sits below |
| Pull quote has a gold left rule | Quote has a 1px top rule |
| Booking page is navy | Booking page is ivory with a navy summary card |
| Health funds strip | Static wrapped list (the scrolling marquee was removed for WCAG 2.2.2) |
| Visit section: two columns | CTA + photo row, then a full-width 4-column info row (Address, Opening hours, Getting here, Call or message) |

Phase 9 includes refreshing DESIGN.md from the built site.

---

## 1. Goal, scope and non-goals

### 1.1 Goal

Ship a fast, accessible, multi-page website for Cove Dental, a private dental studio in Bondi Beach, NSW, Australia. A visitor should be able to understand the studio, trust the dentist, see honest prices and **request a booking** in under two minutes on a phone. The look must match the approved prototype: premium, calm, "the studio on the water", not a dental template.

### 1.2 In scope

- Next.js 16.2 App Router site, **multi-page** (never a one-pager), deployed on Vercel.
- All pages in section 6, ported from the prototype or built from its patterns.
- Booking flow with a **pluggable backend and no database**: booking requests are delivered by email to the practice (and an acknowledgement to the patient). Availability comes from a mock provider until the practice's own booking software is connected.
- SEO, structured data, security headers, accessibility (WCAG 2.2 AA), performance budgets, automated tests.

### 1.3 Non-goals (do not build)

- **No database, no ORM, no KV store.** Nothing is persisted by the website. (If later required, see section 24.)
- No CMS. Content lives in typed TypeScript files (section 11).
- No patient accounts, logins, payments, online deposits, chat widgets, cookie banners, tracking pixels, reviews or testimonials widgets.
- No dark mode. The design uses fixed navy and ivory bands by intent. Do not add `dark:` classes.
- No internationalisation. Language is `en-AU`.
- No embedded Google Map (privacy and performance). A "Get directions" link opens Google Maps.

---

## 2. Hard rules (from the user's CLAUDE.md, apply everywhere)

TypeScript and React:
- No `any`. Use `unknown` and narrow.
- No `as` casts to escape type errors. `as const` is fine. Prefer `instanceof` narrowing for DOM; if a DOM cast is truly unavoidable, use an `eslint-disable-next-line` with a comment explaining why.
- No `// @ts-ignore` / `// @ts-expect-error` without a comment explaining why it's unavoidable.
- **No inline styles.** No `style={{ ... }}` props at all (enforced by lint, section 20.3). Runtime values that styling needs (stagger index, pointer position, measured sizes) are written as CSS custom properties **through refs inside hooks** (`el.style.setProperty('--x', ...)`), never through JSX.
- No `useEffect` whose only job is syncing one piece of state to another: derive it. Effects are only for subscriptions to the outside world (IntersectionObserver, matchMedia, ResizeObserver, scroll, requestAnimationFrame, video playback, `document.fonts`).
- No default exports except framework files (`page`, `layout`, `loading`, `error`, `not-found`, `global-error`, `template`, `default`, `opengraph-image`, `icon`, `sitemap`, `robots`, `manifest`) and tool configs. Named exports everywhere else.
- No `console.log` in committed code. Server errors go through `src/lib/log.ts` (section 18.5).
- Server Actions are public HTTP endpoints: validate every input with Zod on the server and never trust the client (section 13.6).
- `type` over `interface` (except declaration merging). Discriminated unions for state with distinct shapes. Don't annotate what TypeScript infers.
- Functional components only. **One component per file, named after the component.** Custom hooks live in `src/hooks/`.
- Default to Server Components. `"use client"` only for real interactivity or browser APIs, and keep client components as **leaf nodes**.
- `next/image` for every image (width/height or `fill` with `sizes`), `next/link` for internal links.
- Route-specific logic lives in the route segment (route groups, page files), not in a shared component that checks the pathname.
- **React Compiler is OFF.** Memoise intentionally: `useCallback` for handlers whose identity matters (effect dependencies, memoised children), `useMemo` only for genuinely heavy derivations. Don't define objects or arrays inline in JSX props of memoised children.
- Comments explain *why*, never *what*.

Tailwind:
- Class order: **spacing → layout → typography → color → state**. Example: `mt-6 px-gutter flex items-center gap-3 text-label font-semibold text-ink-soft hover:text-ink`. Do **not** install `prettier-plugin-tailwindcss` (it reorders classes into a different order).
- Mobile-first (`sm:`, `md:`, `lg:`, `xl:`).
- No arbitrary values (`w-[237px]`) unless genuinely one-off. Used twice → add a theme token. One-off values for an effect-heavy component go in that component's CSS module.
- Extract repeated class combinations into components or `cn()` helpers, not copy-pasted strings.

Git:
- Branches `<type>-<kebab-description>` with a hyphen, never a slash (`feat-booking-flow`). Types: `feat`, `fix`, `chore` only.
- Conventional Commits, max 100 chars, no scope (`feat: add booking summary card`). Test-only changes are `chore:`.
- **No trailers** in commits or PR descriptions (no `Co-Authored-By`, no "Generated with").
- Commits, pushes and PRs go out as `yogesh20031`. Use `pnpm`, never `npm`.

---

## 3. Intentional changes from the prototype

Build these differently from the prototype, on purpose:

1. **Multi-page information architecture** (section 6). Home becomes an overview with teasers. The career timeline, full fee tables, full FAQ, studio tour and visit details get their own pages.
2. **Hero must not delay LCP.** In the prototype the portrait starts fully clipped (`clip-path: inset(0 0 0 100%)`) and the hero waits for JS (`is-loaded`). In Next.js: the hero intro is **pure CSS** (no JS gate), and the LCP image never starts hidden: no opacity 0 and no full clip on it. It may only "settle" (scale 1.08 → 1 and brightness 0.6 → 1 over 2600ms). Headline lines, lede, actions and slots panel keep their prototype timings (section 15.3). (The prototype's `settle` keyframes rule is also malformed, `.motion .motion .is-loaded @keyframes settle`; define it correctly.)
3. **Reveal gating without flicker** (section 15.2): hidden "before reveal" states apply only after the client reveal controller has marked what's already on screen.
4. **Split headings**: the prototype sets `aria-label` on the heading and hides word spans. In Next.js, render a visually hidden full-text span plus an `aria-hidden` span of word masks (section 9.6).
5. **Footer social links render only when a real URL exists.** Drop the prototype's "Google reviews" button: linking to reviews from advertising can count as using testimonials under Ahpra rules. Use a "Find us on Google Maps" directions link instead.
6. **The smile study (before/after) renders in production only with a verified case** (real patient, consent, unedited photos). The demo version shows an "Illustrative demo" label first, and only outside production (section 11.5).
7. **Booking has two modes** (section 12): `live` (exact times from an availability provider) and `request` (preferred day and time of day). Until the practice's booking software is connected, production runs `request` mode, so no fake times are ever shown to real patients.
8. **Booking bar on phones**: the primary button's label follows the current step ("Continue" on steps 1 and 2, "Request this time" or "Send request" on step 3). It always does what it says.
9. **"See all times"** in the hero panel links to `/book?step=time`, which opens the calendar first with "Not sure yet" preselected (editable), instead of the treatment step.
10. **Reduced motion and JS gating use media queries**, not a `.motion` class on `<html>`: `@media (prefers-reduced-motion: no-preference)` for motion, plus a `reveal-ready` class set by the reveal controller for hidden-before-reveal states.
11. **Breakpoints are consolidated** to five (section 8.4). Verify every layout at the boundary widths.
12. **Booking form fields are controlled inputs** so React 19's automatic form reset after an action never wipes what a patient typed (section 13.4).

---

## 4. Tech stack

| Concern | Choice | Notes |
| --- | --- | --- |
| Runtime | Node.js 24 LTS | `.nvmrc` and `engines` in `package.json` |
| Package manager | pnpm (via corepack) | `packageManager` field in `package.json` |
| Framework | Next.js 16.2.x, App Router, Turbopack | `cacheComponents: true`, `typedRoutes: true` |
| UI | React 19.2 | React Compiler **off** |
| Language | TypeScript, strict | plus `noUncheckedIndexedAccess`, `noFallthroughCasesInSwitch`, `noImplicitOverride` |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`) + CSS Modules for effect-heavy components | tokens in `@theme` (section 8) |
| Fonts | `next/font/google`: Cormorant Garamond (500, 600), Manrope (variable, 400–600) | self-hosted by Next |
| Validation | Zod 4 | shared schema client + server |
| Class helper | `clsx` + `tailwind-merge` (configured, section 8.6) | |
| Server-only guard | `server-only` package | import at the top of every server-only module |
| Email | Resend HTTP API via `fetch` (no SDK) behind an interface | swappable for AWS SES (Sydney) later |
| Bot protection | Cloudflare Turnstile (only on `/book`) + honeypot + signed form timing token | no database needed |
| Unit tests | Vitest + @testing-library/react + jsdom | |
| E2E + a11y | Playwright + @axe-core/playwright | runs against `next build && next start` |
| Lint | ESLint flat config (`eslint .`), `eslint-config-next` core-web-vitals + typescript | `next lint` no longer exists in 16 |
| Format | Prettier (no Tailwind plugin) | |
| Hosting | Vercel, functions region `syd1` | preview deployments per branch |

**Do not add:** framer-motion/motion, GSAP, any UI kit (shadcn, Radix, MUI), any icon library (icons are ported from the prototype sprite), date libraries (the Sydney-time helper in section 12.3 is small and tested), state libraries, analytics SDKs other than the optional Vercel Web Analytics, CSS-in-JS. Each would cost bundle size for something the prototype already does in a few lines. If you believe a dependency is needed, record why in `docs/decisions.md` first.

---

## 5. Architecture overview

### 5.1 Rendering model (Cache Components)

`cacheComponents: true` makes Partial Prerendering the default:

- **Static shell**: every content page is fully static (content comes from TS modules; pure computation). No Suspense needed for them.
- **Dynamic holes**, each wrapped in `<Suspense>` with a same-size skeleton (no layout shift):
  - Home hero **slots panel** in `live` mode: needs current availability (`await connection()`, then the provider).
  - `/book`: reads `searchParams`, needs availability and issues a time-stamped form token. The whole booking flow sits inside one Suspense boundary under a static page intro.
- No `export const dynamic` / `revalidate` route segment config (not allowed with Cache Components). Use `connection()`, `"use cache"` and `cacheLife()` per the bundled docs (`01-app/01-getting-started/08-caching.md`).
- `Date.now()`, `new Date()`, `Math.random()` and `crypto.randomUUID()` in server components must come after `await connection()` inside a Suspense boundary, or inside `"use cache"` code. Content pages must not use them. The copyright year in the footer is computed with `"use cache"` + `cacheLife('days')`.

### 5.2 Server and client boundaries

```
Root layout (server): <html lang="en-AU">, fonts, skip link, RevealController (client, tiny)
 ├─ (home) layout (server): SiteHeader variant="overlay" (client), {children}, SiteFooter (server + FooterLight client shell), MobileBar (server)
 │    └─ page "/" (server): Hero (server) → HeroVideo (client), HeroIntro CSS, SlotsPanel (server, Suspense) | OfferPanel (server)
 │                           TreatmentsFeature (client), BeforeAfter (client), StudioGallery (client), ParallaxController (client), rest server
 ├─ (site) layout (server): SiteHeader variant="solid", {children}, SiteFooter, MobileBar
 │    └─ /treatments, /treatments/[slug], /everyday-care, /emergency, /our-dentist, /the-experience, /fees, /questions, /visit, /privacy, /accessibility
 └─ (booking) layout (server): SiteHeader variant="solid", {children}, SiteFooter (no MobileBar; the page renders BookingBar)
      └─ /book (server shell) → BookingLoader (server, Suspense) → BookingFlow (client) → submitBooking (Server Action)
```

Client components (complete list; anything else is a Server Component): `SiteHeader`, `MenuSheet`, `NavLink`, `HeaderProgress`, `FooterLight`, `RevealController`, `ParallaxController`, `HeroVideo`, `TreatmentsFeature`, `BeforeAfter`, `StudioGallery`, `BookingFlow` and its step components, `BookingBar`, `Turnstile`, `CalendarDownload`. (`CopyrightYear` stays a Server Component, cached with `"use cache"`.)

### 5.3 Booking data flow (no database)

```
Browser /book ──GET──> BookingLoader (server)
                         ├─ getAvailability(mode)  ← mock provider today, practice software later
                         └─ issueFormToken()       ← HMAC(issuedAt)
                       <── BookingFlow props (serialisable)
Browser ──POST Server Action submitBooking(formData)──>
   1. honeypot / form token age / Turnstile verify
   2. Zod parse + normalise
   3. re-derive fee, length, labels from content (never from the client)
   4. live mode: re-check the slot with the provider
   5. deliver via BookingSink: email to practice (+ acknowledgement to patient)
   6. return a discriminated-union state (no PII logged)
```

Nothing is stored by the website. The practice's inbox (and later its booking software) is the system of record.

---

## 6. Information architecture

### 6.1 Routes

| Route | Purpose | Source in prototype | Rendering |
| --- | --- | --- | --- |
| `/` | Overview that leads to booking | `index.html` (all sections) | static + slots hole |
| `/treatments` | All treatments: signature + everyday care | treatments + fees sections | static |
| `/treatments/porcelain-veneers` | Treatment detail | tx item + fees row | static (`generateStaticParams`) |
| `/treatments/dental-implants` | Treatment detail | tx item + fees row | static |
| `/treatments/invisalign` | Treatment detail | tx item + fees row | static |
| `/treatments/teeth-whitening` | Treatment detail | tx item + fees row | static |
| `/everyday-care` | Check-ups, hygiene, children, fillings | treatments foot + Everyday care fees | static |
| `/emergency` | Pain or broken tooth: call now | facts, fees row, FAQ, visit emergency line | static |
| `/our-dentist` | Dr Amara Okafor: profile, credentials, timeline | dentist section | static |
| `/the-experience` | First visit, comfort, studio tour | experience + studio sections | static |
| `/fees` | Consultation, price lists, paying, funds | fees section | static |
| `/questions` | Full FAQ, grouped | FAQ section | static |
| `/visit` | Address, hours, getting here, contact | visit section | static |
| `/book` | Booking request | `book.html` | static intro + dynamic flow |
| `/privacy` | Privacy policy (placeholder until the practice supplies theirs) | `privacy.html` privacy section | static |
| `/accessibility` | Accessibility statement | `privacy.html` accessibility section | static |
| 404 / error | Friendly fallback with phone + home link | new | static |

Use exactly these slugs. Keep `/treatments/[slug]` slugs in `content/treatments.ts` as a union type so `typedRoutes` catches typos.

### 6.2 Navigation

- **Header nav** (≥ `xl`, 1120px): Treatments `/treatments`, Our dentist `/our-dentist`, The experience `/the-experience`, Fees & funds `/fees`, Visit us `/visit`. Current page gets `aria-current="page"` and full `on-navy` colour (client `NavLink` using `usePathname`; that is presentation of the current location, not route logic).
- **Header actions**: "Dental emergency? 02 9000 0000" phone link (≥ `md`), "Book a consultation" small gold button to `/book` (≥ `md`), Menu toggle (< `xl`).
- **Menu sheet** (< `xl`): the five links in Cormorant 2.25rem with gold hairlines, plus Emergency `/emergency`; full-width gold "Book a consultation"; emergency phone at the foot.
- **Mobile bar** (< `md`, all pages except `/book`): gold "Book a consultation" cell, WhatsApp icon cell, Call icon cell.
- **Footer**: Studio column (Treatments, Everyday care, Our dentist, The experience, Fees & funds, Questions); Visit column (address, hours, Get directions); Contact column (phone, email, Book a consultation, Emergency, Privacy policy, Accessibility).

### 6.3 Home page section order

Ordered for a patient deciding on a phone (from the UI review): what it is and what the first visit costs → what they offer → who you'll see → what happens → what it costs → proof and place → questions → how to get there.

1. **Hero**: headline, lede, Book + "Explore treatments" (`/treatments`), portrait, desktop sea video, slots panel (`live`) or offer panel (`request`), both stating **$250, 45 minutes, credited within six months**.
2. **Facts strip**: Emergency appointments (qualified wording), Open until 7pm, HICAPS on the spot, By the ocean pool.
3. **Signature treatments** (feature section) + everyday care foot: "Book a check-up" (`/book?visit=checkup`), "Everyday care fees" (`/everyday-care#fees`), phone for anything else. Each treatment row links to its detail page as well as booking.
4. **Dentist intro**: portrait, name, role, quote, short bio, credentials, "Meet Dr Okafor" → `/our-dentist` (the timeline lives there).
5. **The Cove experience**: 3-step journey + two parallax photos + amenities, link "More about your first visit" → `/the-experience`.
6. **Fees**: consultation card + Everyday care and Signature treatments price groups + note, link "All fees and health funds" → `/fees`.
7. **Smile study**: only if a verified case exists (otherwise omitted in production).
8. **Inside the studio**: squeeze gallery (6 panels).
9. **Questions**: the 5 featured FAQs + link "All questions" → `/questions`.
10. **Visit**: CTA + photo, then the 4-column info row.

Cross-links rule: every section that names a price, a treatment or the dentist links to the page with the full detail, and every page ends with a booking action.

---

## 7. Project structure

Create the app in `web/` (the repo root keeps `PRODUCT.md`, `DESIGN.md`, `plan.md`, `prototype/`).

```
dental-site/
├─ plan.md, PRODUCT.md, DESIGN.md, prototype/, .impeccable/
├─ docs/decisions.md                 # deviations and why
├─ .github/workflows/ci.yml
└─ web/
   ├─ AGENTS.md, CLAUDE.md           # from create-next-app; CLAUDE.md also points to ../plan.md
   ├─ next.config.ts, tsconfig.json, eslint.config.mjs, postcss.config.mjs, prettier.config.mjs
   ├─ vitest.config.ts, playwright.config.ts, .nvmrc, .env.example
   ├─ public/video/hero-waves.mp4, public/favicon assets
   ├─ e2e/                           # Playwright specs (section 21)
   └─ src/
      ├─ env.ts                      # server env, Zod-validated (section 18.2)
      ├─ app/
      │  ├─ layout.tsx, globals.css, not-found.tsx, error.tsx, global-error.tsx
      │  ├─ sitemap.ts, robots.ts, opengraph-image.jpg, icon.svg, apple-icon.png
      │  ├─ (home)/layout.tsx, (home)/page.tsx
      │  ├─ (site)/layout.tsx
      │  ├─ (site)/treatments/page.tsx, (site)/treatments/[slug]/page.tsx
      │  ├─ (site)/everyday-care/page.tsx, (site)/emergency/page.tsx
      │  ├─ (site)/our-dentist/page.tsx, (site)/the-experience/page.tsx
      │  ├─ (site)/fees/page.tsx, (site)/questions/page.tsx, (site)/visit/page.tsx
      │  ├─ (site)/privacy/page.tsx, (site)/accessibility/page.tsx
      │  ├─ (booking)/layout.tsx, (booking)/book/page.tsx, (booking)/book/actions.ts
      │  └─ (dev)/kitchen-sink/page.tsx   # every component and state; notFound() in production
      ├─ components/
      │  ├─ icons/        ArrowIcon.tsx, PhoneIcon.tsx, ChatIcon.tsx, ... (one per file)
      │  ├─ ui/           Button.tsx, ButtonLink.tsx, TextLink.tsx, PhotoTag.tsx, Section.tsx,
      │  │                SectionHead.tsx, SplitHeading.tsx, PageIntro.tsx, VisuallyHidden.tsx,
      │  │                HairlineList.tsx, Placeholder.tsx, JsonLd.tsx
      │  ├─ layout/       SiteHeader.tsx, NavLink.tsx, MenuSheet.tsx, HeaderProgress.tsx, Logo.tsx,
      │  │                SiteFooter.tsx, FooterLight.tsx, FooterColumns.tsx, CopyrightYear.tsx,
      │  │                MobileBar.tsx, SkipLink.tsx
      │  ├─ motion/       RevealController.tsx, ParallaxController.tsx
      │  ├─ home/         Hero.tsx, HeroVideo.tsx, SlotsPanel.tsx, SlotsPanelSkeleton.tsx, OfferPanel.tsx,
      │  │                FactsStrip.tsx, TreatmentsFeature.tsx, TreatmentRow.tsx, TreatmentStage.tsx,
      │  │                EverydayCareFoot.tsx, SmileStudy.tsx, BeforeAfter.tsx, DentistIntro.tsx,
      │  │                ExperienceJourney.tsx, ExperiencePhotos.tsx, StudioGallery.tsx, StudioPanel.tsx,
      │  │                FeaturedQuestions.tsx, VisitSection.tsx
      │  ├─ dentist/      Credentials.tsx, Timeline.tsx, TimelineItem.tsx
      │  ├─ fees/         ConsultCard.tsx, PriceGroup.tsx, PriceRow.tsx, PayingRow.tsx, FundsList.tsx
      │  ├─ faq/          FaqList.tsx, FaqItem.tsx
      │  ├─ visit/        VisitInfo.tsx, HoursTable.tsx, ContactButtons.tsx
      │  ├─ treatments/   TreatmentFacts.tsx, TreatmentSteps.tsx, Considerations.tsx, RelatedTreatments.tsx,
      │  │                TreatmentIndexRow.tsx
      │  ├─ cta/          BookingBand.tsx
      │  └─ booking/      BookingFlow.tsx, BookingStep.tsx, StepVisit.tsx, VisitOption.tsx, StepTime.tsx,
      │                   DayPicker.tsx, TimePicker.tsx, WindowPicker.tsx, StepDetails.tsx, Field.tsx,
      │                   ConsentField.tsx, BookingSummary.tsx, BookingBar.tsx, Confirmation.tsx,
      │                   CalendarDownload.tsx, Turnstile.tsx, BookingSkeleton.tsx
      ├─ content/        practice.ts, navigation.ts, treatments.ts, everyday-care.ts, fees.ts, funds.ts,
      │                  dentist.ts, experience.ts, studio.ts, faqs.ts, smile-study.ts, socials.ts,
      │                  emergency.ts, legal.ts, images.ts, content.test.ts, launch.test.ts
      ├─ hooks/          useReducedMotion.ts, useMediaQuery.ts, useInView.ts, useScrollVar.ts
      ├─ lib/
      │  ├─ cn.ts, cn.test.ts, log.ts, site-url.ts, structured-data.ts
      │  └─ booking/     types.ts, visits.ts, schema.ts, time.ts, schedule.ts, reducer.ts, ics.ts,
      │                  reference.ts, form-token.ts, turnstile.ts, email-templates.ts,
      │                  availability/{index,mock,pms}.ts, sink/{index,email,log,fail}.ts, *.test.ts
      ├─ styles/         motion.css (imported by globals.css)
      └─ assets/images/  all photos (static imports → automatic width/height + blur placeholder)
```

Each `*.module.css` sits next to its component (`TreatmentsFeature.module.css`, `BeforeAfter.module.css`, `FooterLight.module.css`, `StudioGallery.module.css`, `Hero.module.css`).

---

## 8. Design system implementation

### 8.1 Fonts (`src/app/layout.tsx`)

```tsx
import { Cormorant_Garamond, Manrope } from 'next/font/google'

const display = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'], display: 'swap', variable: '--font-cormorant' })
const body = Manrope({ subsets: ['latin'], display: 'swap', variable: '--font-manrope' })
// <html lang="en-AU" className={`${display.variable} ${body.variable}`}>
```

Rules (from DESIGN.md, "The Serif Speaks Rule"): Cormorant only at ≥ 1.35rem, weight 500 (600 only for the slots panel title if the prototype uses it). Manrope never above 1.2rem. Tabular figures (`tabular-nums`) for times, prices, hours, step numbers and day chips.

### 8.2 Tokens (`src/app/globals.css`)

Copy these values exactly; they are the prototype's `:root` variables.

```css
@import "tailwindcss";
@import "../styles/motion.css";

@theme {
  /* Colour: whole-region materials + champagne jewellery (DESIGN.md "Region" and "Jewellery" rules) */
  --color-navy: #0f1e33;
  --color-navy-deep: #0a1626;
  --color-navy-line: rgb(200 169 106 / 0.28);
  --color-gold: #c8a96a;          /* lines, icons, primary button, selected states. Never text on ivory. */
  --color-gold-soft: #dcc59a;     /* gold button hover only */
  --color-gold-text: #8a6a2e;     /* gold you can read on ivory (4.7:1) */
  --color-gold-text-sand: #795b23;/* same role inside the sand band (5.4:1) */
  --color-ivory: #faf7f2;
  --color-sand: #f2ece2;
  --color-paper: #ffffff;         /* booking option cards only */
  --color-ink: #0f1e33;
  --color-ink-soft: #3d4a5c;      /* 8.4:1 on ivory */
  --color-on-navy: #faf7f2;
  --color-on-navy-soft: rgb(250 247 242 / 0.74);
  --color-on-navy-label: #e9dfcc; /* small labels on navy ("Label Shell" rule) */
  --color-rule: rgb(15 30 51 / 0.14);
  --color-error-blush: #f3b9a6;   /* validation on navy only */

  --font-display: var(--font-cormorant), "Iowan Old Style", "Palatino Linotype", Georgia, serif;
  --font-sans: var(--font-manrope), "Helvetica Neue", Arial, sans-serif;

  /* Type scale (fluid). Name = role, not size. */
  --text-display: clamp(3.25rem, 8.2vw, 6rem);
  --text-display--line-height: 0.98;
  --text-display--letter-spacing: -0.02em;
  --text-headline: clamp(2.5rem, 5vw, 4.25rem);
  --text-headline--line-height: 1.02;
  --text-headline--letter-spacing: -0.01em;
  --text-title: clamp(1.6rem, 2.2vw, 2rem);
  --text-title--line-height: 1.1;
  --text-quote: clamp(1.6rem, 2.6vw, 2.2rem);
  --text-quote--line-height: 1.3;
  --text-lede: clamp(1.05rem, 1.3vw, 1.2rem);
  --text-lede--line-height: 1.65;
  --text-label: 0.85rem;
  --text-label--line-height: 1.4;
  --text-button: 0.95rem;
  --text-button--line-height: 1;

  /* Layout */
  --spacing-gutter: clamp(1.25rem, 4vw, 3rem);
  --spacing-section: clamp(5rem, 11vw, 9.5rem);
  --spacing-section-head: clamp(3rem, 6vw, 5rem);
  --spacing-header: 84px;
  --container-wrap: 82.5rem;       /* 1320px */
  --container-wrap-wide: 92.5rem;  /* 1480px: header, hero */

  /* Breakpoints (section 8.4) */
  --breakpoint-sm: 40rem;   /* 640 */
  --breakpoint-md: 45rem;   /* 720 */
  --breakpoint-lg: 60rem;   /* 960 */
  --breakpoint-xl: 70rem;   /* 1120 */
  --breakpoint-2xl: 90rem;  /* 1440 */

  /* Motion: one curve for everything (DESIGN.md) */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --radius-none: 0;
}

@utility wrap { width: min(100% - 2 * var(--spacing-gutter), var(--container-wrap)); margin-inline: auto; }
@utility wrap-wide { width: min(100% - 2 * var(--spacing-gutter), var(--container-wrap-wide)); margin-inline: auto; }

@layer base {
  html { scroll-behavior: smooth; scroll-padding-top: var(--spacing-header); overflow-x: clip;
         scrollbar-color: var(--color-gold) var(--color-navy); -webkit-text-size-adjust: 100%; }
  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
  body { overflow-x: clip; font-family: var(--font-sans); font-size: 1rem; line-height: 1.65;
         color: var(--color-ink); background: var(--color-ivory); -webkit-font-smoothing: antialiased; }
  ::selection { background: var(--color-gold); color: var(--color-navy); }
  :focus-visible { outline: 2px solid var(--color-gold-text); outline-offset: 3px; }
  [data-tone="navy"] :focus-visible, [data-tone="navy-deep"] :focus-visible { outline-color: var(--color-gold); }
  h1, h2, h3 { text-wrap: balance; }
}
```

Port the remaining base rules from the top of `prototype/styles.css` (scrollbar styling, caret colour, image defaults). Tailwind's preflight already resets margins and lists.

### 8.3 Section materials

`Section` component (`components/ui/Section.tsx`, server) renders a `<section>` with `data-tone` and the band's background/text colours and vertical padding `py-section`:

| tone | background | text | hairlines | focus ring | used by |
| --- | --- | --- | --- | --- | --- |
| `ivory` | ivory | ink | rule | gold-text | treatments, dentist, fees, page intros, legal |
| `sand` | sand | ink | rule | gold-text-sand | experience, questions |
| `navy` | navy | on-navy | navy-line | gold | smile study, studio, visit, CTA bands |
| `navy-deep` | navy-deep | on-navy | navy-line | gold | footer, facts strip |

Neighbouring sections must change material (Region Rule). Never put a navy or gold filled card on ivory, with one sanctioned exception carried over from the prototype: the consultation card (navy) in the fees grid and the booking summary card.

### 8.4 Breakpoints (consolidated from the prototype)

| Prototype px | Use | Tailwind |
| --- | --- | --- |
| 640 | booking options 2 columns | `sm` |
| 700, 720 | header phone + book button, mobile bar hidden, visit info 2 columns, footer padding | `md` |
| 900, 960, 1000, 1020 | hero split, section-head 2 columns, dentist grid, timeline horizontal, paying 3 columns, footer 4 columns, studio vertical tabs, treatments 2 columns + stage, fees grid, smile-study grid, booking 2 columns + summary, legal 2 columns | `lg` |
| 1080, 1120 | full nav replaces menu, visit CTA/photo row + 4-column info row | `xl` |
| 1440 | type and spacing caps only | `2xl` |

After building each section, check it at 959, 960, 1119, 1120, 390 and 1440 wide.

### 8.5 Component-level CSS

Use Tailwind for spacing, layout, type and colour. Use a CSS Module when a component needs keyframes, multi-layer gradients, `clip-path` animations, `::before/::after` art, `::details-content`, or `background-clip: text`. Port those rules from the prototype verbatim, rename BEM classes to module classes, and keep values identical. Effect components: `Hero`, `TreatmentsFeature`, `BeforeAfter`, `StudioGallery`, `FooterLight`, `FaqItem` (details animation), `Timeline` (line draw).

### 8.6 `cn()` (`src/lib/cn.ts`)

```ts
import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Teach tailwind-merge our custom scales, or it treats `text-display` as a colour and drops it next to `text-ink`.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['display', 'headline', 'title', 'quote', 'lede', 'label', 'button'],
      spacing: ['gutter', 'section', 'section-head', 'header'],
      container: ['wrap', 'wrap-wide'],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

`cn.test.ts` must assert: `cn('text-display text-ink')` keeps both; `cn('text-title', 'text-display')` keeps only `text-display`; `cn('px-gutter', 'px-4')` keeps only `px-4`; `cn('bg-navy', 'bg-ivory')` keeps only `bg-ivory`. If the tailwind-merge version's theme keys differ, fix the config until these pass.

### 8.7 Icons

Port every `<symbol>` from the prototype's inline sprite (`prototype/index.html` and `book.html`, top of `<body>`) into one component each under `components/icons/` with identical `viewBox` and paths: Arrow, Phone, Chat (WhatsApp), Grip, Check, Pin, Pause, Play, Plus, Clock, Card, Funds (shield-check), Plan (calendar), Calendar, Chevron, Instagram, Facebook. Signature:

```tsx
type IconProps = { className?: string }
export function ArrowIcon({ className }: IconProps) {
  return <svg className={cn('size-[1.1em] shrink-0', className)} viewBox="0 0 24 24" aria-hidden="true" focusable="false">…</svg>
}
```

(`size-[1.1em]` is used by every icon, so add `--spacing-icon: 1.1em` to `@theme` and use `size-icon`.) Icons are always decorative; the accessible name lives on the link or button.

---

## 9. Shared components

Each entry: purpose, props, behaviour, server/client. Port markup and classes from the prototype selector named in brackets.

### 9.1 Buttons and links (`.btn`, `.link`)

- `Button` (server-safe, renders `<button>`), `ButtonLink` (wraps `next/link`), props: `variant: 'gold' | 'navy' | 'outline-navy'`, `size: 'md' | 'sm'`, `block?: boolean`, `icon?: 'arrow' | 'none'`.
  - gold: `bg-gold text-navy`, hover `bg-gold-soft`, active `translate-y-px`, min-height 3.25rem (md) / 2.75rem (sm), padding 0 1.75rem / 0 1.25rem, square corners, `text-button font-semibold tracking-[0.01em]` (add `--tracking-button` token), trailing arrow nudges `translate(2px,-2px)` on hover over 250ms ease-out. Port the gold shine sweep `.btn--gold::after` (motion-safe only).
  - disabled / pending: 60% opacity, `cursor-progress`.
- `TextLink` (`.link`): `text-gold-text` on light tones, `text-gold` on navy tones (read `tone` prop or inherit via `data-tone` CSS), weight 600, underline 1px at 0.35em offset in 40% of the colour, solid on hover. Optional trailing arrow.
- External links: `target="_blank" rel="noopener"` plus visually hidden "(opens in a new tab)".

### 9.2 `PhotoTag` (`.photo-tag`)

Solid navy label on photos (no gradients, readable on any photo): absolute, `left-5 bottom-5`, `flex gap-[0.85rem] items-baseline`, padding 0.6rem 0.95rem, 0.85rem 600, `text-on-navy bg-navy`. Optional leading `<span>` in `on-navy-soft` weight 400 (e.g. "01 / 04", "Since 2017"). Optional icon (gold, 1rem, centred). Used by treatment stage, dentist portrait, location photo, treatment detail photo.

### 9.3 `SectionHead` (`.section-head`)

Heading (`SplitHeading`, `text-headline`) + optional intro paragraph (`text-lede text-ink-soft`, max 34rem). Stacked on mobile; from `lg` two columns (heading left, intro right) aligned to the bottom, with `mb-section-head`.

### 9.4 `PageIntro` (pattern from `book.html` `.book-head` and `privacy.html` `.doc-head`)

For every inner page: `pt-[calc(var(--spacing-header)+clamp(2.5rem,6vw,4.5rem))]` (add as token `--spacing-page-top`), optional back/breadcrumb link (0.9rem 600 ink-soft with chevron), `h1` in `text-display` (inner pages may use the smaller `clamp(3rem, 7vw, 5.5rem)`: add `--text-page-title`), lede (1.1rem ink-soft, max 36rem), optional actions row, optional right-hand 4:5 photo with `PhotoTag` at `lg`.

### 9.5 `HairlineList`

The DESIGN.md "Hairline Rule": lists divided by 1px `rule` (or `navy-line` on navy) above and below each row. Used for credentials, hours, price rows, related treatments, considerations.

### 9.6 `SplitHeading` (`[data-split]`)

Server component. Props: `as: 'h1' | 'h2' | 'h3'`, `children: string`, `className`.

```tsx
<h2 className={className} data-split>
  <span className="sr-only">{text}</span>
  <span aria-hidden="true" data-reveal-group>
    {words.map((word, i) => (
      <span key={i} className="split-word"><span>{word}</span></span>
    ))}
  </span>
</h2>
```

Join words with a normal space between `.split-word` spans. CSS in `motion.css` (section 15.2): each `.split-word` is an `inline-block` mask (`overflow:hidden; vertical-align:top; padding-bottom:.1em; margin-bottom:-.1em`), inner span rises from `translateY(105%)` over 1100ms with `--i * 70ms` delay. The `--i` index is set by `RevealController` (it treats `data-reveal-group` children uniformly).

### 9.7 `Placeholder`

Renders the prototype's placeholder notes ("Prototype placeholder: …") only when the content item is marked `placeholder: true` **and** `VERCEL_ENV !== 'production'`. In production, placeholder-only blocks render nothing (and `launch.test.ts` fails if placeholder content would be shown, section 11.4).

### 9.8 `SiteHeader` (client; `.site-header`)

- Props: `variant: 'overlay' | 'solid'`. The `(home)` layout passes `overlay`; others `solid`.
- `overlay`: starts as navy-to-transparent gradient over the hero, becomes solid navy with a `0 1px 0 navy-line` shadow once the hero leaves the viewport. Observe the element with id `hero` (rendered by `Hero`) with IntersectionObserver `rootMargin: "-80px 0px 0px 0px"`; if it isn't found, be solid.
- Home intro (motion-safe): header inner fades/drops in (opacity 0→1, translateY(-12px)→0, 900ms, delay 900ms), CSS only.
- `HeaderProgress`: 2px gold reading-progress line under the header, visible only when solid. A rAF-throttled passive scroll listener writes `--p` (0..1) on the line element via ref; CSS `transform: scaleX(var(--p))`.
- Logo (`.logo`): 1px gold teardrop mark rotated -45deg, "Cove" Cormorant, "Dental" uppercase tracked small (the only tracked uppercase besides Before/After tags and day chips).
- Menu toggle (`.menu-toggle`): two 1px bars that rotate into a cross; label "Menu" / "Close"; `aria-expanded`, `aria-controls="menu-sheet"`.
- `MenuSheet`: fixed below the header, full height, navy, scrollable; closes on link click, on Escape (focus returns to the toggle) and when the viewport reaches `xl`. While open: `body` scroll locked (class on `<body>` set in the toggle handler, not an effect syncing state), mobile bar hidden, header solid. Focus moves to the first link when opened.

### 9.9 `MobileBar` (server; `.mobile-bar`)

Fixed bottom, `< md` only, `grid-cols-[1fr_3.5rem_3.5rem]` (add `--spacing-bar-cell: 3.5rem`), `pb-[env(safe-area-inset-bottom)]`, navy with top `navy-line`. Cells: gold "Book a consultation" (`/book`), WhatsApp (`aria-label="WhatsApp Cove Dental"`), Call (`aria-label="Call Cove Dental on 02 9000 0000"`). Hidden while the menu sheet is open (`body.menu-open .mobile-bar { display:none }` in globals). Pages with the bar add bottom padding to the footer equal to the bar height.

### 9.10 `SiteFooter` + `FooterLight` (`.site-footer`, adapted from 21st.dev "Beam Wordmark Footer" by Kedhareswer, MIT)

- `SiteFooter` (server) renders `<FooterLight>` (client shell that owns the `<footer>` element and refs) and passes the columns as `children` (server-rendered).
- Layers (all `aria-hidden`, pointer-events none): top rule (1px gradient brighter at `--b`), sky (`wash`, `beam`, `glow`, `grain`); then `.site-footer__top` columns; then the wordmark box with 4 letter spans and the foot fade.
- Behaviour, ported exactly from `prototype/site.js` (footer block):
  - Stagger: each label, list item, note and legal line gets `--d` = 70ms × order; letters get `--d` = 260 + 75 × index ms (set via refs on mount).
  - Fit: measure the word at 100px, scale to the column width, cap at 42% of target width; crop height = size × (baseline + CUT) with CUT = -0.06; baseline from canvas `measureText` font-bounding-box metrics (fallback 0.8).
  - Letter alignment: write `--rw/--rh` (footer size), per-letter `--x/--y` (offset chain to the footer), `--top/--bot` (wordmark gradient range). Recompute on ResizeObserver (rAF-debounced) and after `document.fonts.ready`.
  - Light loop (only while the footer intersects at threshold 0.12, and not under reduced motion): beam position `--b` drifts as `58 + 9 × (0.7 sin(0.21t) + 0.3 sin(0.077t + 1.3))`; with the pointer inside, target = (30 + 52 × u) × 0.75 + drift × 0.25; frame-rate-independent easing `to + (from - to) × (1 - k)^(dt×60)` with k 0.035 (beam), 0.16 (glow position), 0.06 (glow strength). Writes `--b`, `--px`, `--py`, `--g`.
  - Reduced motion: no loop; beam fixed at 58%; glow still follows the pointer directly; no reveal hiding; letters don't hop.
  - Reveal: add `is-in` the first time the footer intersects; hairlines draw (scaleX 0→1, 1100ms), items rise (14px, 900ms), letters rise from `translateY(85%)` (1250ms).
  - Letters lift on hover (`translateY(-0.045em)`, brightness 1.3) and hop on click (`letter-hop` keyframes, 750ms); remove the class on `animationend`.
- Columns per section 6.2. Copyright year via `CopyrightYear` (server, `"use cache"` + `cacheLife('days')`). Social buttons (`.social-btn`, glassy square, lift, gold tooltip) render only for entries in `content/socials.ts` that have a `url`. Phones: footer `padding-bottom` = mobile bar height (`calc(3.5rem + env(safe-area-inset-bottom))`) so the bar crops the wordmark instead of hiding it.

### 9.11 `RevealController` and `ParallaxController` (client, render `null`)

Specified in section 15.

### 9.12 `BookingBand` (CTA band)

Navy band ending every inner page: Cormorant headline ("Your first visit starts with a conversation." or page-specific), one-sentence lede including the **consultation credit sentence** (section 11.3), gold "Book a consultation" + WhatsApp text link. Port styles from the Visit CTA (`.visit__cta`).

---

## 10. Page specifications

For each page: sections in order, content source, layout notes. Metadata titles/descriptions are in section 17.2.

### 10.1 Home `/`

Order per section 6.3. Component details:

**Hero** (`.hero`, `Hero.module.css`). Server component with `id="hero"`.
- Grid: mobile areas `"portrait" "copy" "slots"`; portrait height `52svh`, min 20rem, top gradient for header legibility. At `lg`: `grid-template-columns: minmax(0,1fr) 44%`, areas `"copy portrait"`; the video (`.hero__media`) sits behind the copy at opacity .38 with left/bottom navy washes; slots panel absolute at `left: calc(56% - 4rem)`.
- Copy: `h1` "The art of / a natural smile." in two `.line` masks (`text-display`); lede (verbatim from prototype); actions: gold "Book a consultation" `/book`, underlined "Explore treatments" `/treatments`.
- Portrait: `assets/images/hero-smile.webp`, `next/image` with `preload` (or `loading="eager"` + `fetchPriority="high"`, see image docs), `sizes="(min-width: 960px) 44vw, 100vw"`, `object-position: 50% 30%`. **LCP rule** (section 3, item 2).
- `HeroVideo` (client leaf): `<video muted loop playsInline preload="none" poster=… aria-hidden>`; only at `lg` and without reduced motion: set `preload="auto"` and `play()` (catch rejection); pause when scrolled out of view, resume when back (only if it was auto-paused); pause/play button (`.video-toggle`, hidden below `lg`) with `aria-label` "Pause background video" / "Play background video". Use `useMediaQuery('(min-width: 60rem)')` + `useReducedMotion()`.
- Panel: `live` mode → `<Suspense fallback={<SlotsPanelSkeleton/>}><SlotsPanel/></Suspense>`; `request` mode → `OfferPanel`. Both: title (Cormorant 1.6rem), note "**$250** for 45 minutes with Dr Okafor, including a 3D smile scan. It comes off your first treatment if you go ahead within six months." (build from `consultationNote()` in content, never hand-typed).
  - `SlotsPanel` (server, async): `await connection()`, get the first 3 open slots (any visit type) from the availability provider; rows link to `/book?day=YYYY-MM-DD&time=HH:mm` with `aria-label="Book Monday 21 December at 10:00am"`; "See all times" → `/book?step=time`. If no slots in 14 days: show "Call to find a time" with the phone link.
  - `OfferPanel` (server): same note + "Request a time" gold button `/book` + "Or call 02 9000 0000".
  - Skeleton: identical box size (fixed row heights) so nothing shifts.
- Parallax (motion-safe): portrait image translates `--hero-scroll × 8vh`, video `× 12vh` (`--hero-scroll` = min(1, scrollY / innerHeight), written on `<html>` by `ParallaxController`).

**Facts strip** (`.facts`, navy-deep): 4 items with gold icons; copy from content: "Emergency appointments / Call before 10am to be seen the same day where we can", "Open until 7pm / Monday to Thursday", "HICAPS on the spot / Pay only the gap", "By the ocean pool / Two minutes from Icebergs". Reveal group.

**Signature treatments** (`TreatmentsFeature`, client; `.tx*`, `TreatmentsFeature.module.css`). Port the prototype exactly:
- Layout: list column + `TreatmentStage` (desktop only). At `lg`: `grid-template-columns: minmax(0,1.4fr) minmax(0,0.8fr)`, gap `clamp(3rem,7vw,7rem)`. Stage: `justify-self:end; width:min(100%,27rem)` (**width is required**: the stage only holds absolute children and collapses to 0 without it), sticky at `top: header + 2rem`, 4:5, sand background, figures cross-fade 900ms, active image scales 1.05→1, filter `saturate(.78) contrast(.96) brightness(1.02)`, `PhotoTag` "0N / 04 Name".
- Rows: `h3 > button` trigger (`aria-expanded`, `aria-controls`) with number (01–04, gold-text), name (Cormorant, inactive at ink 62% alpha), short fee ("From $1,900"); a 2px gold progress line at the top of the active row; body region (`role="region"`, `aria-labelledby`) that collapses with `grid-template-rows: 0fr ↔ 1fr` over 700ms; inactive bodies are `inert`.
- Body: mobile-only 16:10 thumbnail (bleeds into the number column, `margin-left:-3.5rem`), description, `dl` Fee / Time, two links: "Book a [name] consultation" (`/book?visit=<id>`) and "About [name]" (`/treatments/<slug>`).
- Timer (desktop `lg` only, not under reduced motion): the active row's progress line runs `tx-fill` 7s linear; `animationend` opens the next row. Running only when the section is ≥ 40% in view, the pointer (mouse only) isn't over the list, and focus isn't inside the list. Clicking a row stops autoplay for good. Pause/Play toggle below the list (`aria-label` "Pause: stop opening treatments automatically" / "Play: open each treatment in turn"); hover/focus pausing listens on the list only so the toggle still works. State is a small reducer: `{ current, stopped, hovering, focused, inView }`; classes `is-autoplay`/`is-running` are **derived** in render.
- Foot (`EverydayCareFoot`): sentence + phone link; links "Book a check-up" `/book?visit=checkup`, "Everyday care fees" `/everyday-care#fees`.

**Dentist intro** (`DentistIntro`, ivory): grid `0.8fr / 1.2fr` at `lg`, `align-items:center`. Portrait `figure` (`width:min(100%,30rem)`, 4:5) with `PhotoTag` "Since 2017 · Principal dentist" and the wipe-up reveal (clip-path on the **img**, not the figure). Body: `SplitHeading` "Dr Amara Okafor", role line (gold-text), quote (top rule, `text-quote`), bio, `Credentials` (2-col `dl`: Memberships; Registration "General dentist, AHPRA DEN…"), `TextLink` "Meet Dr Okafor" → `/our-dentist`.

**Experience** (sand): `SectionHead` "The Cove experience"; `ExperienceJourney` (3 numbered steps, `text-title` names, gold-text-sand numerals); `ExperiencePhotos` (two overlapping 3:4 photos on a 12-col grid, second framed by a 10px sand border; curtain reveal on the img; parallax speeds -0.08 and 0.1 via `data-parallax`); amenities list with check icons (copy from content; the emergency amenity uses the qualified wording); link → `/the-experience`.

**Fees** (ivory): `SectionHead` "Fees & health funds"; grid `0.8fr / 1.2fr` at `lg`: `ConsultCard` (navy, sticky at `lg`) + price groups (Everyday care, Signature treatments) + note; `TextLink` "All fees and health funds" → `/fees`.

**Smile study** (navy, only when `smileStudy.status === 'verified'` in production): copy column (`0.8fr`) + `BeforeAfter` (`1.6fr`), case `dl` (Treatment, Visits, Dentist), risk statement and consent line (section 11.6).

`BeforeAfter` (client; `.compare*`): 16:10, after image full, before image clipped to `--pos`; 1px gold handle with a 3.25rem navy grip (gold ring, grip icon); `role="slider"`, `tabindex=0`, `aria-valuemin/max/now`, `aria-valuetext="N% before"`; pointer capture drag; keys ←/→ 2% (Shift 10%), Home/End; Before/After tags (0.75rem, 600, tracking 0.16em, uppercase, 72% navy). One demo sweep (50→18→82→50 over 2600ms, cubic in-out) the first time it's ≥ 60% visible, 450ms after; any interaction cancels it; grip pulses during the sweep; no sweep under reduced motion. Position is written to CSS via ref (`--pos`), never React state per frame.

**Inside the studio** (navy; `StudioGallery` client, `.panels`): 6 panels from `content/studio.ts`; one open at a time (`flex-grow: 6` active); each panel's trigger is a button with `aria-expanded`; ←/→/↑/↓ move and open (roving focus); at `lg` the closed panels show vertical tab labels; captions; note "Placeholder photography" via `Placeholder`.

**Questions** (sand): `FeaturedQuestions` = 5 FAQs with `featured: true`, rendered by `FaqItem` (native `<details name="faq">` so only one is open; `::details-content` block-size transition 600ms; plus icon rotates); link → `/questions`.

**Visit** (navy; `VisitSection`): row 1 at `xl`: CTA (h2 "Your first visit starts with a conversation.", lede with the credit sentence, gold Book + WhatsApp link) beside the 4:3 Bondi photo with `PhotoTag` (pin icon) "Two minutes' walk from Bondi Icebergs"; equal visual weight, `align-items:center`. Row 2: `VisitInfo` 4 blocks (Address + Get directions; Opening hours `HoursTable`; Getting here; Call or message `ContactButtons` + emergency line), 1 col → 2 cols at `md` → 4 cols with left dividers at `xl`. The first hours row has no top border.

### 10.2 `/treatments`

1. `PageIntro`: "Treatments", lede "Cosmetic and restorative treatment planned around your face, and gentle everyday care for the whole family."
2. Signature treatments: `TreatmentIndexRow` hairline list (photo thumb 4:5 at `lg`, name Cormorant, one-line description, "From $X per unit", time, links "About" and "Book a consultation").
3. Everyday care: rows for Check-up & clean, Children's check-up, Emergency appointment, Fillings and repairs (call), linking to `/everyday-care` anchors and `/emergency`.
4. `BookingBand`.

### 10.3 `/treatments/[slug]` (template)

`generateStaticParams` from `content/treatments.ts`; `generateMetadata` per treatment; unknown slug → `notFound()`.

1. `PageIntro`: breadcrumb "Treatments" link, h1 name, lede (summary), actions "Book a [name] consultation" (`/book?visit=<id>`) + "See all fees" (`/fees`); photo with `PhotoTag` showing the fee.
2. `TreatmentFacts`: 3-column hairline row: Fee ("From $1,900 per tooth"), Time ("2 visits over 3 weeks"), First step ("$250 consultation, credited within six months").
3. "Is it right for you?": `SectionHead` + hairline list of suitability points.
4. "How it works" (sand): numbered steps (`TreatmentSteps`, journey pattern).
5. "Fees": `ConsultCard` + a price row for this treatment with what's included + payment-plan sentence.
6. "Things to consider" (`Considerations`): risks, alternatives and the standard risk statement (section 11.6).
7. Treatment FAQs (`FaqList`).
8. `RelatedTreatments` hairline links.
9. `BookingBand`.

All clinical copy for sections 3, 4, 6 and 7 is **placeholder** until Dr Okafor approves it. Write neutral structural placeholders ("Dr Okafor will explain whether veneers suit your teeth and bite at the consultation.") and mark them `placeholder: true`. Never write outcome promises, success rates or pain claims.

### 10.4 `/everyday-care`

`PageIntro` "Everyday care" → sections with ids: `#check-ups` (Check-up, scale & clean: what's included, from $240, 60 minutes placeholder, Book a check-up), `#children` (Children's check-up from $120, Child Dental Benefits Schedule mention, Book), `#fillings` (call to book), `#fees` (Everyday care `PriceGroup`), link to `/emergency`, `BookingBand` variant with "Book a check-up".

### 10.5 `/emergency`

Designed for someone in pain on a phone: the **first screen is the call action**.
1. `PageIntro` tone navy: h1 "Dental emergency?", lede "Call before 10am and we'll do our best to see you the same day.", huge gold `tel:` button "Call 02 9000 0000", WhatsApp link, today's opening hours (static list of all days; highlight not required).
2. "What counts as an emergency" (placeholder list, dentist-approved).
3. "Go to a hospital emergency department if…" (placeholder: swelling affecting breathing or swallowing, uncontrolled bleeding, a serious injury), marked placeholder for dentist approval.
4. Outside opening hours: after-hours instructions (placeholder number from the practice).
5. Emergency fee row ("from $180").

### 10.6 `/our-dentist`

1. `PageIntro`-style split: portrait + name, role, quote.
2. Bio (longer; placeholder beyond the prototype's paragraph).
3. `Credentials` (memberships, registration, qualifications) with a link "Check Dr Okafor's registration on the Ahpra public register" (external).
4. `Timeline` "Training & career" (port `.timeline*`: vertical on mobile with the line on the left; 5 columns with a horizontal top line at `lg`; the line draws on reveal; 2017 dot in gold).
5. "How Dr Okafor works" (placeholder) + `BookingBand`.

### 10.7 `/the-experience`

1. `PageIntro` "The Cove experience".
2. Journey (3 steps) + photos (parallax) + amenities.
3. "If you feel nervous" (sand): copy from the FAQ answer about nerves (stop signal, pace), sedation options mention as in the prototype amenities.
4. Inside the studio: `StudioGallery` (navy).
5. `BookingBand`.

`ParallaxController` is rendered by this page and the home page only.

### 10.8 `/fees`

1. `PageIntro` "Fees & health funds" with the prototype's intro sentence.
2. Fees grid (consult card + both price groups + note).
3. `PayingRow` (3 columns: Claim on the spot, All major health funds, Interest-free payment plans).
4. `FundsList` (static list + "Fund not listed? Call … and we'll check before you book.").
5. Fee FAQs (filter `faqs` by `group: 'fees'`).
6. `BookingBand`.

### 10.9 `/questions`

`PageIntro` "Questions", then groups (h2 each): Fees & health funds, Your visit, Treatments, Emergencies, Children. Each group is a `FaqList` (`details name="faq-<group>"`). No FAQPage structured data (Google limits FAQ rich results to authoritative government and health sites). `BookingBand`.

### 10.10 `/visit`

`VisitSection` (full) + "Getting here" detail (parking, bus, coastal walk; placeholders where unconfirmed) + "Studio access: ask us when you book" + `BookingBand`. Directions link: `https://maps.google.com/?q=<encoded address>` in a new tab.

### 10.11 `/book`

Section 13.

### 10.12 `/privacy` and `/accessibility`

Port `prototype/privacy.html` content split into two pages (`PageIntro` + `doc-layout`: sticky in-page nav at `lg`, prose max 42rem, h3 600 1rem, body ink-soft). Keep the placeholder note ("The practice will replace this page with its reviewed privacy policy before launch") via `Placeholder`. Privacy page must additionally list the overseas service providers that receive data (Resend, Cloudflare, Vercel) for APP 8 (section 18.6), marked placeholder for the practice to confirm.

### 10.13 Not found and errors

`not-found.tsx`: `PageIntro` "We couldn't find that page." with links Home, Treatments, Book, and the phone. `error.tsx` (client, required by Next): "Something went wrong on our side." + "Try again" (reset) + phone. `global-error.tsx` minimal with its own `<html>`.

---

## 11. Content model

### 11.1 Principle

All copy and facts live in `src/content/*.ts` as typed data. Components never hard-code facts (phone, fees, hours, credit wording, emergency wording). Port the **current** prototype copy verbatim (it already includes the UI-review fixes), then extend.

### 11.2 Types (sketch; refine as needed)

```ts
// content/practice.ts
// Typed separately: inside the `as const` object an empty array would become `readonly []`.
const CLOSURES: readonly DayId[] = [] // YYYY-MM-DD, supplied by the practice (public holidays, leave)

export const PRACTICE = {
  name: 'Cove Dental',
  phone: { display: '02 9000 0000', href: 'tel:+61290000000' },
  whatsapp: 'https://wa.me/61400000000',
  email: 'hello@example.com',
  address: { line1: 'Level 1, 12 Notts Avenue', suburb: 'Bondi Beach', state: 'NSW', postcode: '2026' },
  mapsUrl: 'https://maps.google.com/?q=Notts+Avenue+Bondi+Beach+NSW',
  hours: [
    { days: [1, 2, 3, 4], label: 'Mon – Thu', open: '08:00', close: '19:00' },
    { days: [5], label: 'Friday', open: '08:00', close: '17:00' },
    { days: [6], label: 'Saturday', open: '09:00', close: '14:00' },
    { days: [0], label: 'Sunday', open: null, close: null },
  ],
  closures: CLOSURES,
  ahpra: 'DEN0001234567',
  placeholder: true,
} as const

export const CONSULTATION = { fee: 250, minutes: 45, creditMonths: 6 } as const
```

Other types: `Treatment` (`id: SignatureVisitId; slug: TreatmentSlug; name; shortName; summary; description; fee: { from: number; unit?: string; includes: string }; time: string; image: StaticImageData; imageAlt; suitability: Copy[]; steps: Step[]; considerations: Copy[]; faqs: Faq[]; related: TreatmentSlug[]; placeholder: boolean }`, `PriceRow`, `Fund`, `Faq` (`{ id; question; answer; group: FaqGroup; featured?: boolean }`), `TimelineItem`, `StudioPanel`, `SmileStudy` (discriminated union, 11.5), `Social` (`{ label; icon; url: string | null }`).

### 11.3 Single-source wording helpers (`content/wording.ts`)

The UI review found the same fact worded differently in four places. These helpers are the only way to render them:

```ts
export const consultationCredit = () =>
  `The full $${CONSULTATION.fee} comes off your first treatment if you go ahead within ${numberWord(CONSULTATION.creditMonths)} months.`
export const consultationNote = () => /* "$250 for 45 minutes with Dr Okafor, including a 3D smile scan. It comes off your first treatment if you go ahead within six months." */
export const emergencyPromise = () => "Call before 10am and we'll do our best to see you the same day."
export const emergencyShort = () => 'Call before 10am to be seen the same day where we can'
```

`content.test.ts` asserts that no content file contains "same day" or "within six months" outside these helpers (grep the source), so wording can't drift again.

### 11.4 Placeholders and the launch check

- Every content item that is mock data has `placeholder: true` (practice facts, dentist, fees, durations, funds list, photos, social URLs, privacy text, smile study).
- `Placeholder` component hides placeholder notes in production (9.7).
- `src/content/launch.test.ts` runs only with `LAUNCH_CHECK=1` (`pnpm check:launch`) and fails if: any content item has `placeholder: true`; `PRACTICE.email` ends with `example.com`; the phone is `02 9000 0000`; any social has `url: null` while being rendered; the smile study isn't `verified` but is enabled; privacy text is the placeholder. This is the gate before pointing the real domain at the site.

### 11.5 Smile study

```ts
type SmileStudy =
  | { status: 'none' }
  | { status: 'demo'; before: StaticImageData; after: StaticImageData; caseFacts: CaseFact[] }      // never in production
  | { status: 'verified'; before: StaticImageData; after: StaticImageData; caseFacts: CaseFact[]; consentRecordedOn: string }
```

Home renders the section if `verified`, or if `demo` and not production (then the "Illustrative demo" label is the **first** line of the copy column, before the case facts).

### 11.6 Compliance rules for all copy (Ahpra advertising guidelines, Australian Consumer Law, Privacy Act)

Automated in `content.test.ts` where possible; otherwise checked in review (Phase 9).

1. **No testimonials** about clinical aspects anywhere (no reviews, star ratings, quotes from patients, review widgets, links presented as "reviews").
2. **Banned words** (case-insensitive, test fails): `painless`, `pain-free`, `best`, `guarantee`, `guaranteed`, `100%`, `perfect`, `specialist`, `expert`, `world-class`, `miracle`, `risk-free`, `no risk`.
3. **Dr title**: first mention on every page identifies her as a dentist ("Dr Amara Okafor, dentist" or "general dentist"). Never "cosmetic dentist" as a title (implies a specialty that doesn't exist); describe services instead ("cosmetic and restorative dentistry").
4. **Before/after images**: only real, consented, unedited, same lighting and angle, with treatment and number of visits stated, plus the risk statement. Stock photos must never be presented as results; treatment photos are illustrative and paired with descriptions, not outcome claims.
5. **Risk statement** on every treatment detail page and the smile study: "Any treatment carries risks, and results differ from person to person. We recommend a second opinion before going ahead with cosmetic treatment." (prototype wording).
6. **Prices**: "from" prices with what's included; state that the exact fee is confirmed in writing before treatment. The consultation credit always carries its condition (helper 11.3). Health-fund claims never promise "no gap".
7. **Emergencies**: always the qualified wording (helper 11.3).
8. **Inducements**: the $250 credit is an inducement, so its terms (six months) must appear wherever it's mentioned.
9. **Privacy collection notice** at the point of collection (booking step 3), section 13.5.

### 11.7 Images (`content/images.ts`)

Move `prototype/images/*.webp` into `src/assets/images/` and import statically (gives width/height and `blurDataURL`). Every image has meaningful `alt` from the prototype (decorative images `alt=""`). Credits stay in `docs/SOURCES.md` (copy of `prototype/SOURCES.md`, plus the implants photo: Pexels 40488560, which is not yet credited). All are placeholders until the practice supplies its own photography.

---

## 12. Booking domain and backend (no database)

### 12.1 Modes and adapters

| Env | Values | Meaning |
| --- | --- | --- |
| `BOOKING_MODE` | `live` \| `request` | `live`: exact open times from an availability provider; patient requests a specific time. `request`: patient picks a day and a time of day (Morning / Afternoon / Evening) derived from opening hours; staff confirm by text. |
| `AVAILABILITY_PROVIDER` | `mock` \| `pms` | Only read in `live` mode. `mock` = deterministic fake schedule (dev, previews, tests). `pms` = practice software adapter (stub until the practice's system is known, section 24). |
| `BOOKING_SINK` | `email` \| `log` \| `fail` | Where a valid request goes. `email` = practice notification + patient acknowledgement. `log` = accept without sending (dev). `fail` = always fails (tests of the failure UX). `log` and `fail` are rejected at startup when `VERCEL_ENV === 'production'`. |

**Production until the practice software is connected: `BOOKING_MODE=request`, `BOOKING_SINK=email`.** `env.ts` refuses to start production with `live` + `mock`, so fake times can never reach real patients.

Interfaces (`lib/booking/types.ts`):

```ts
export type VisitGroup = 'consult' | 'care'
export type VisitId = 'veneers' | 'implants' | 'invisalign' | 'whitening' | 'unsure' | 'checkup' | 'child'
export type DayId = string   // 'YYYY-MM-DD', a Sydney calendar date (validated by schema)
export type ClockTime = string // 'HH:mm', 24h Sydney wall-clock time
export type TimeWindow = 'morning' | 'afternoon' | 'evening'

export type Visit = { id: VisitId; group: VisitGroup; name: string; line: string; minutes: number; feeLabel: string; feeNote: string }

export type Slot = { time: ClockTime; available: boolean }
export type AvailabilityDay = { dayId: DayId; slots: Slot[] }           // live mode
export type RequestDay = { dayId: DayId; windows: TimeWindow[] }         // request mode

export type BookingOptions =
  | { mode: 'live'; days: AvailabilityDay[] }
  | { mode: 'request'; days: RequestDay[] }

export type AvailabilityProvider = {
  getDays(input: { fromDayId: DayId; dayCount: number; now: Date }): Promise<AvailabilityDay[]>
  isAvailable(input: { dayId: DayId; time: ClockTime; visitId: VisitId; now: Date }): Promise<boolean>
}

export type BookingRequest = {
  reference: string
  visit: Visit
  when: { kind: 'slot'; dayId: DayId; time: ClockTime; startUtc: string; endUtc: string }
      | { kind: 'window'; dayId: DayId; window: TimeWindow }
  patient: { name: string; phone: string; email: string; firstVisit: boolean; nervous: boolean; note: string }
  consentAt: string // ISO timestamp when the server accepted the request
}

export type BookingSink = { deliver(request: BookingRequest): Promise<{ ok: true } | { ok: false; reason: 'unavailable' | 'rejected' }> }
```

`lib/booking/visits.ts` builds the `Visit` list from content (ids and copy from `prototype/mock-data.js`): veneers, implants, invisalign, whitening, unsure → consult group, 45 minutes, "$250", note = consultation credit; checkup → care, 60 minutes (placeholder), "from $240", "HICAPS on the day, so you only pay the gap"; child → care, 30 minutes (placeholder), "from $120", "Ask us about the Child Dental Benefits Schedule". `getVisit(id)` is the only way the server learns a fee or length: **never from form data**.

### 12.2 Schedule rules

- Horizon: 28 days (live) / 21 days (request), starting today in **Sydney** time.
- Opening hours and closures from `PRACTICE`. Closed days are not offered.
- Lead time: no live slot starts within 2 hours of now; in request mode, today's windows that have already ended are dropped, and today is dropped entirely after 15:00.
- Windows from opening hours: morning = open → 12:00, afternoon = 12:00 → 17:00, evening = 17:00 → close; a window is offered only if it is at least 60 minutes long. (Mon–Thu: all three; Fri: morning, afternoon; Sat: morning, afternoon 12:00–14:00.)
- Mock live slots (`availability/mock.ts`): per-weekday templates (Mon–Thu `08:30 10:00 11:30 14:00 15:30 17:00 18:00`; Fri `08:30 10:00 11:30 14:00 15:30`; Sat `09:00 10:30 12:00`). A slot is "booked" when `fnv1a(dayId + time) % 10 < 3` (deterministic, so tests and screenshots are stable). Same slots for every visit type.

### 12.3 Sydney time (`lib/booking/time.ts`, pure, shared server/client, fully unit-tested)

Servers run in UTC and patients may be anywhere; every date and time in the booking system is a **Sydney** wall-clock value, converted to UTC only for the calendar file and the email. This implementation was verified in the prototype from New York, London and Sydney device timezones across both daylight-saving changes:

```ts
const sydneyParts = new Intl.DateTimeFormat('en-AU', {
  timeZone: 'Australia/Sydney', hourCycle: 'h23',
  year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric',
})

type Parts = { year: number; month: number; day: number; hour: number; minute: number }

function partsAt(ms: number): Parts {
  const parts: Parts = { year: 0, month: 0, day: 0, hour: 0, minute: 0 }
  for (const { type, value } of sydneyParts.formatToParts(new Date(ms))) {
    if (type === 'year' || type === 'month' || type === 'day' || type === 'hour' || type === 'minute') parts[type] = Number(value)
  }
  return parts
}

// How far Sydney's clock is ahead of UTC at an instant (changes with daylight saving).
function sydneyOffset(ms: number) {
  const p = partsAt(ms)
  return Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute) - ms
}

export function sydneyWallTimeToUtc(dayId: DayId, time: ClockTime): Date {
  const [y, m, d] = dayId.split('-').map(Number)
  const [h, min] = time.split(':').map(Number)
  const wall = Date.UTC(y, m - 1, d, h, min)
  // Second pass picks the right offset on the night the clocks change.
  return new Date(wall - sydneyOffset(wall - sydneyOffset(wall)))
}
```

(With `noUncheckedIndexedAccess`, destructured numbers are `number | undefined`: parse `dayId`/`time` with a regex and return early on mismatch instead of using `!`.)

Also export: `sydneyToday(now: Date): DayId`, `sydneyNowTime(now: Date): ClockTime`, `addDays(dayId, n)` (via `Date.UTC` arithmetic), `weekdayOf(dayId)` (`getUTCDay()` on `Date.UTC(y,m-1,d)`), `formatDayLong(dayId)` → "Monday 21 December" and `formatDayShort(dayId)` → "Mon, 21 Dec" (format `new Date(Date.UTC(y,m-1,d,12))` with `timeZone: 'UTC'`), `formatTime('14:30')` → "2:30pm".

Tests (`time.test.ts`) run under `TZ=America/New_York` and `TZ=Australia/Sydney` (two Vitest projects or `process.env.TZ` per file before imports) and cover: a summer date (AEDT, +11), a winter date (AEST, +10), the first Sunday of October (DST starts at 2am), the first Sunday of April (DST ends at 3am), `addDays` across month and year ends, `formatTime` for 00:00, 12:00, 12:30, 18:00.

### 12.4 Availability loading

`availability/index.ts` (`import 'server-only'`): `getBookingOptions(now)` returns `BookingOptions` for the configured mode; `getFirstOpenSlots(now, count)` for the hero panel. Called only after `await connection()` inside Suspense. No caching in `live` mode with real data (freshness matters); the mock can be called freely.

### 12.5 Form token (stateless anti-bot timing, `form-token.ts`, server-only)

`issueFormToken(now)` → `${issuedAtMs}.${hmacSha256(FORM_TOKEN_SECRET, issuedAtMs)}` (base64url, `node:crypto`). `verifyFormToken(token, now)` → valid signature (constant-time compare), age ≥ 3 seconds and ≤ 2 hours. Issued in `BookingLoader` (request time), posted as a hidden field.

### 12.6 Server Action `submitBooking` (`app/(booking)/book/actions.ts`)

```ts
'use server'

export type BookingActionState =
  | { status: 'idle' }
  | { status: 'invalid'; fieldErrors: Partial<Record<BookingField, string>> }
  | { status: 'unavailable' }               // live slot was taken since the page loaded
  | { status: 'blocked' }                   // bot check failed
  | { status: 'failed' }                    // delivery failed: show the phone fallback
  | { status: 'requested'; confirmation: Confirmation }

export async function submitBooking(_prev: BookingActionState, formData: FormData): Promise<BookingActionState> { … }
```

Steps, in order (each returns early):

1. **Honeypot**: a visually hidden `company` field (`tabIndex={-1}`, `autoComplete="off"`, label "Leave this empty"). If filled → return a fake `requested` (don't tell bots) and deliver nothing.
2. **Form token**: `verifyFormToken`; invalid → `blocked`.
3. **Turnstile**: verify `cf-turnstile-response` with `https://challenges.cloudflare.com/turnstile/v0/siteverify` (POST `secret`, `response`, optional `remoteip` from `x-forwarded-for`). Failure → `blocked`. (Skipped only when `TURNSTILE_SECRET_KEY` is Cloudflare's documented test key in test environments.)
4. **Validate** with the shared Zod schema (`schema.ts`):
   - `visit`: `z.enum([...visit ids])`
   - `dayId`: `/^\d{4}-\d{2}-\d{2}$/` and within the horizon and an open day
   - `time` (live) `/^\d{2}:\d{2}$/` or `window` (request) enum
   - `name`: trim, 2–100 chars, "Enter your name."
   - `phone`: strip spaces, brackets, dashes; must match `^(?:\+?61|0)4\d{8}$` → "Enter an Australian mobile, like 0412 345 678." Normalise to `+614XXXXXXXX`.
   - `email`: `z.email()` → "Enter an email address, like name@example.com."
   - `firstVisit`: `'yes' | 'no'`; `nervous`: checkbox `'on' | undefined`
   - `note`: trim, max 500 → "Keep this under 500 characters."
   - `consent`: must equal `'on'` → "Tick the box so we can contact you."
   - Use `z.flattenError(result.error).fieldErrors` and map to the first message per field. Messages match the prototype's error copy exactly.
   - Invalid → `invalid` with field errors.
5. **Re-derive** the visit from `getVisit(id)`; compute `startUtc/endUtc` with `sydneyWallTimeToUtc` and `visit.minutes`.
6. **Live mode only**: `provider.isAvailable(...)`; false → `unavailable`.
7. **Reference**: `CD-` + 6 chars of an unambiguous alphabet (no 0/O/1/I) from `crypto.getRandomValues`.
8. **Deliver** via the sink. Failure → `failed`.
9. Return `requested` with a `Confirmation` built from server-trusted data: `{ reference, visitName, visitGroup, minutes, dayLabel, when: { kind: 'slot', timeLabel, startUtc, endUtc } | { kind: 'window', windowLabel }, firstName }`.

Never log names, phones, emails or notes. Log only `{ reference, outcome, mode }` via `log.ts`.

Server Actions already reject cross-origin calls (Origin vs Host check); don't disable it. Body size stays at the default limit.

### 12.7 Email delivery (`sink/email.ts`, `email-templates.ts`)

- Transport: `POST https://api.resend.com/emails` with `Authorization: Bearer RESEND_API_KEY`, JSON `{ from, to, reply_to, subject, text, html }`. 10s timeout (`AbortSignal.timeout`). One retry on 5xx/network error. Non-2xx after retry → `{ ok: false }`.
- **Practice notification** to `BOOKING_EMAIL_TO`, `reply_to` = patient email, subject `New booking request CD-XXXXXX: Check-up & clean, Mon 21 Dec 10:00am` (request mode: "Mon 21 Dec, morning"). Body: reference, visit, requested time or window, patient name, mobile, email, first visit or returning, nervous yes/no, note, consent time, and the line "This is a request. Confirm it with the patient by text." Plain text + simple HTML table. **Escape every user value in HTML** (`&<>"'`).
- **Patient acknowledgement** to the patient: subject "We've got your request · Cove Dental"; body: "Thanks, {first name}. We've got your request for {visit} on {day} at {time | in the morning}. We'll text you within the hour to confirm it, during opening hours. This isn't a confirmed appointment yet." + phone, address, "Need to change it? Reply to this email or call." No health details beyond the visit type.
- If the practice email succeeds and the acknowledgement fails, still return success (the practice has the request).
- Sending domain needs SPF, DKIM and DMARC records (launch checklist). From address: `bookings@<practice domain>`.

### 12.8 Calendar file (`lib/booking/ics.ts`, client)

Only offered in `live` mode (a window isn't an appointment time). Built from `startUtc`/`endUtc` returned by the server; UTC stamps (`DTSTART:20261220T230000Z`); `SUMMARY:{visit} at Cove Dental`; `LOCATION` with escaped commas; `DESCRIPTION:{minutes}-minute {consultation|visit} with Dr Amara Okafor. Request {reference}, awaiting confirmation.`; `UID:{reference}@<domain>`; CRLF line endings. `CalendarDownload` creates a Blob URL on click (not during render) and revokes it after download.

---

## 13. Booking UI (`/book`)

Port `prototype/book.html`, `book.css`, `book.js` (layout, steps, calendar, summary, bar, confirmation, motion). Then apply the following.

### 13.1 Page structure

```tsx
// app/(booking)/book/page.tsx
export default function BookPage({ searchParams }: PageProps<'/book'>) {
  return (
    <main id="main">
      <BookingIntro />                       {/* static: back link, h1 "Book a visit", lede */}
      <Suspense fallback={<BookingSkeleton />}>
        <BookingLoader searchParams={searchParams} />
      </Suspense>
    </main>
  )
}
```

`BookingLoader` (server, async, same file or `components/booking/BookingLoader.tsx`): `await connection()`, read params, build options, issue the form token, compute initial state from params, render `<BookingFlow options=… initial=… formToken=… turnstileSiteKey=… />`. The skeleton reserves the steps column and the summary card so nothing shifts.

Intro copy (prototype): h1 "Book a visit"; lede "A $250 consultation with Dr Amara Okafor, or a check-up for you or your child. Choose a time and we'll text to confirm within the hour, during opening hours." (request mode: "Choose a day that suits you and we'll text to confirm a time within the hour, during opening hours.").

### 13.2 URL parameters (prefill)

| Param | Effect |
| --- | --- |
| `visit=<VisitId>` | preselect the visit; open the first incomplete step |
| `day=YYYY-MM-DD&time=HH:mm` | live mode only, if still available: preselect; visit defaults to `unsure` if not given |
| `step=time` | open step 2 first; visit defaults to `unsure` |

Invalid or unavailable params are ignored silently.

### 13.3 State (`lib/booking/reducer.ts`, unit-tested)

```ts
type Step = 1 | 2 | 3
type BookingState = {
  visitId: VisitId | null
  dayId: DayId | null
  time: ClockTime | null        // live
  window: TimeWindow | null     // request
  openStep: Step
  weekPage: number
  details: { name: string; phone: string; email: string; firstVisit: 'yes' | 'no'; nervous: boolean; note: string; consent: boolean }
  errors: Partial<Record<BookingField, string>>
}
type BookingAction =
  | { type: 'chooseVisit'; visitId: VisitId }
  | { type: 'chooseDay'; dayId: DayId }          // clears time/window
  | { type: 'chooseTime'; time: ClockTime }
  | { type: 'chooseWindow'; window: TimeWindow }
  | { type: 'openStep'; step: Step }
  | { type: 'pageWeek'; delta: -1 | 1 }
  | { type: 'setDetail'; field: DetailField; value: string | boolean } // clears that field's error
  | { type: 'setErrors'; errors: Partial<Record<BookingField, string>> }
```

Everything else is **derived** in render: step completion, the summary values (title "Your consultation" / "Your check-up", length, fee and note from `getVisit`), the bar text, button labels. No effects syncing state.

### 13.4 Form and action wiring

- `const [state, formAction, pending] = useActionState(submitBooking, { status: 'idle' })`.
- `<form action={formAction} onSubmit={handleSubmit} noValidate>`. Hidden inputs carry `visit`, `dayId`, `time`/`window`, `formToken`, the honeypot, and Turnstile's response field.
- Detail fields are **controlled** from the reducer (React 19 resets uncontrolled fields after a form action; a patient must never lose what they typed).
- `handleSubmit` runs client validation first (same Zod schema): if steps 1/2 are incomplete or details are invalid, `preventDefault()`, dispatch errors, open the right step and focus the problem (13.6). Otherwise let the action run.
- Pending: all submit buttons disabled, primary label "Sending…".
- Results:
  - `invalid`: dispatch server field errors, open step 3, focus the first invalid field.
  - `unavailable`: "That time was just taken. Please choose another." on step 2; call `router.refresh()` to reload availability; open step 2.
  - `blocked`: "We couldn't check this request. Please try again, or call 02 9000 0000." (form kept).
  - `failed`: "We couldn't send your request. Please call 02 9000 0000 and we'll book you in. Your details are still here." (form kept).
  - `requested`: render `Confirmation` in place of the layout, hide the intro and the bar, scroll to top, focus the confirmation heading.
- Server messages are rendered in a `role="alert"` container above the summary button and the bar.

### 13.5 Steps

All three steps are `section`s with a header (number, `h2` title, selected value when done, "Change" button with visually hidden context) and a body whose closed state is `inert`. Opening a step from a user action: `flushSync` the dispatch, `scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' })`, focus the step's first control with `{ preventScroll: true }`.

**Step 1 "What brings you in?"** Two fieldsets with visible legends: "A consultation about treatment" (veneers, implants, Invisalign, whitening, then "Not sure yet" spanning both columns at `sm`) and "Everyday care" (Check-up & clean, Children's check-up). Option cards: white (`paper`) square cards with a round check mark; selected = navy with a gold check. Continue button.

**Step 2 "Choose a time"** (live): month label (`aria-live="polite"`), prev/next week buttons (7 days per page), day radio chips (weekday abbr uppercase, date, "N free" / "Full"; full days disabled), then times grouped Morning / Afternoon / Evening as radio chips (booked = disabled, struck through, visually hidden "(booked)"). Day change animates days in from the side of travel; times stagger in. **Request mode**: same day chips (no "free" count; closed days omitted), then a "Preferred time" radio group of windows with their hours ("Morning, 8am to 12pm"). Continue button.

**Step 3 "Your details"**: floating-label fields (Full name, Mobile with hint "We'll text to confirm.", Email), segmented "Have you been to Cove before?", the "I feel nervous about the dentist" switch, optional note ("Please don't include medical details here. We'll ask for those privately at your visit."), the **collection notice** (new, APP 5): "We use these details only to arrange your visit. They're sent to the Cove team by email and aren't stored on this website. See our privacy policy." then the consent checkbox ("I agree to Cove Dental contacting me about this booking, as described in the privacy policy." where the link opens `/privacy` in a new tab with visually hidden "(opens in a new tab)"). Turnstile widget (managed, renders only when the step is open; loads `https://challenges.cloudflare.com/turnstile/v0/api.js` with `next/script` `strategy="lazyOnload"` on this page only).

### 13.6 Errors and accessibility

Port the fixes already made in the prototype:
- Each error message has an id (`interest-error`, `slot-error`, `name-error`, …). While (and only while) an error shows, its id is added to `aria-describedby` of the affected control(s) and `aria-invalid="true"` is set. For radio groups, every radio in the group gets it.
- A failed Continue focuses the first control of the group that needs an answer (step 1: first visit option; step 2: first enabled day, or first enabled time if a day is chosen), which then reads the error.
- A failed submit focuses the first invalid field.
- The phone field keeps `phone-hint` in its description and adds `phone-error` when invalid.
- Errors clear as soon as the field is corrected.

### 13.7 Summary card and booking bar

- `BookingSummary` (sticky at `lg`): portrait, title ("Your consultation"/"Your check-up"), "with Dr Amara Okafor", rows Treatment, Day, Time (or Preferred time), Length, Fee (+ note: the credit sentence for consultations, the HICAPS/CDBS note for care); values animate when changed (`value-in`); primary submit "Request this time" (request mode: "Send request"); notes "Free to change or cancel up to 24 hours before", "HICAPS on the day, so you only pay the gap"; address card with Get directions.
- `BookingBar` (below `lg`): text (selected day/time or "Choose a time"), **Call** icon button (`tel:`, 2.75rem, gold icon, `navy-line` border, `aria-label="Call Cove Dental on 02 9000 0000"`), and the primary button whose label and action follow the open step: steps 1–2 "Continue" (same handler as the step's Continue button), step 3 "Request this time" / "Send request" (submits). Footer padding below `lg` makes room for the bar.

### 13.8 Confirmation

Port `.confirm*`: drawn success ring (circle then tick), h2 "Thank you, {first name}." (focused, `tabIndex={-1}`), lede: live "We've got your request for {Monday 21 December} at {10:00am}. We'll text {phone} within the hour to confirm it, during opening hours." / request "We've got your request for {Monday 21 December}, {in the morning}. We'll text {phone} within the hour with a time." Details `dl` (Consultation/Visit, When with minutes, With, Where, Reference). Actions: "Add to calendar" (live only), "Back to home". Next steps list (prototype copy). The phone shown is the one the patient typed (from client state), so they can catch a typo.

### 13.9 No-JavaScript fallback

The stepped flow needs JavaScript. Inside the Suspense boundary render a `<noscript>` block: "Booking online needs JavaScript. Call 02 9000 0000 or message us on WhatsApp and we'll book you in."

---

## 14. Accessibility (WCAG 2.2 AA)

Update `PRODUCT.md` from 2.1 to 2.2 AA (the accessibility statement promises 2.2).

- Landmarks: one `header`, `nav` (labelled "Main"), `main#main`, `footer`; skip link "Skip to content" first in the body (gold, appears on focus).
- One `h1` per page; headings in order; `SplitHeading` keeps the real text available to assistive tech.
- Focus visible everywhere: 2px ring, `gold-text` on light, `gold` on dark, 3px offset. Never `outline: none` without a replacement.
- Keyboard: menu (Escape closes and returns focus), treatments accordion (buttons), before/after slider (arrows, Shift, Home/End), studio gallery (arrows), FAQ (native details), booking radios (native arrow keys), day pagination buttons.
- Moving content: hero video has a pause button; treatments auto-advance has Pause/Play and pauses on hover/focus (WCAG 2.2.2); no marquees; the footer beam is decorative and stops under reduced motion.
- `prefers-reduced-motion: reduce`: no reveals hidden, no parallax, no autoplay of video or treatments, no sweep, no beam loop, instant scroll; content shows in its final state.
- Target size: interactive targets ≥ 44×44px on touch layouts (mobile bar cells 56px, chips 44px, icon buttons 44px).
- Colour contrast per token notes (section 8.2). Gold (`#c8a96a`) is never text on ivory. Placeholder-grey disabled times are acceptable as disabled controls but must be marked "(booked)" for screen readers.
- Forms: visible labels, hints and errors associated (13.6), `autocomplete` on name/tel/email, `inputmode="tel"`.
- Images: meaningful `alt`; decorative `alt=""`; video `aria-hidden`.
- Language `en-AU`; times formatted for Australians ("2:30pm", "Monday 21 December").
- Automated: axe (Playwright) on every route at 390 and 1440 with zero serious/critical violations. Manual: VoiceOver (iOS Safari, macOS Safari) pass through home and the booking flow before launch.

---

## 15. Motion system

### 15.1 Principles

One curve (`--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`) for everything except the footer's own curves. Slow, settling, never bouncy (the footer letter hop is the single playful exception, on click only). Animate `transform`, `opacity`, `clip-path`, `filter` only; never layout properties (except `grid-template-rows` for the accordion and `block-size` for details, as in the prototype). All motion sits inside `@media (prefers-reduced-motion: no-preference)`.

### 15.2 Reveal system (`styles/motion.css` + `RevealController`)

Attributes (usable from Server Components): `data-reveal` (single element), `data-reveal-group` (stagger its direct children), `data-split` (heading word masks, 9.6).

`RevealController` (client, in the root layout, renders nothing):
1. On mount and on every pathname change (`usePathname` in the effect deps), collect targets: `[data-reveal]`, `[data-reveal-group] > *`, `[data-split]`.
2. Set `--i` (child index) on each group child via `style.setProperty`.
3. Mark targets **already within the viewport** as `is-in` synchronously (bounding-rect check), so nothing on screen flickers.
4. Add `reveal-ready` to `<html>` (once).
5. Observe the rest with one IntersectionObserver (`threshold: 0.15`, `rootMargin: "0px 0px -8% 0px"`); add `is-in` and unobserve on intersect.
6. Watch `main` with a MutationObserver for streamed or client-rendered nodes carrying reveal attributes (Suspense content, booking steps) and run steps 2–5 for them.
7. Under reduced motion: mark everything `is-in` immediately and skip observing.

CSS (port values from `prototype/styles.css` "Motion" block):

```css
@media (prefers-reduced-motion: no-preference) {
  .reveal-ready [data-reveal]:not(.is-in),
  .reveal-ready [data-reveal-group] > :not(.is-in) { opacity: 0; transform: translateY(26px); }
  [data-reveal], [data-reveal-group] > * { transition: opacity 900ms var(--ease-out), transform 1000ms var(--ease-out); }
  [data-reveal-group] > * { transition-delay: calc(var(--i, 0) * 90ms); }
  .reveal-ready [data-split]:not(.is-in) .split-word > span { transform: translateY(105%); }
  [data-split] .split-word > span { transition: transform 1100ms var(--ease-out); transition-delay: calc(var(--i, 0) * 70ms); }
}
```

If JavaScript never runs, `reveal-ready` is never set and everything is visible.

### 15.3 Motion catalogue (values from the prototype)

| Element | Motion |
| --- | --- |
| Home header (overlay) | opacity 0→1, translateY(-12px)→0, 900ms, delay 900ms (CSS on load) |
| Hero headline lines | translateY(110%)→0 inside masks, 1300ms; line 2 delay 140ms (CSS on load) |
| Hero lede / actions | opacity + translateY(16px), 900ms, delays 550ms / 700ms |
| Hero slots/offer panel | opacity + translateY(28px), 1000ms, delay 850ms; rows translateX(12px), 700ms, delay 1150 + 110ms × i |
| Hero portrait | settle: scale 1.08→1, brightness 0.6→1, 2600ms (never hidden; section 3) |
| Hero parallax | portrait `× 8vh`, video `× 12vh` of `--hero-scroll` |
| Section headings | words rise 105%→0, 1100ms, 70ms stagger |
| Generic reveal | opacity + translateY(26px), 900/1000ms, groups 90ms stagger |
| Treatments | body rows 0fr↔1fr 700ms; progress line 7s linear; stage cross-fade 900ms; image scale 1.05→1 |
| Dentist portrait | img clip-path inset(100% 0 0 0)→0 1400ms, scale 1.12→1 1800ms; photo tag fades in after 900ms |
| Timeline | line draws scaleY (mobile) / scaleX (`lg`) 1400ms |
| Experience photos | img clip-path curtain 1400ms (second +250ms); parallax -0.08 / 0.1 |
| Before/after | demo sweep 2600ms; grip pulse 1300ms × 2; handle eases back 500ms after drag |
| Location photo | img scale 1.1→1, 2200ms |
| FAQ | `::details-content` block-size 600ms; plus icon rotates |
| Gold button | hover shine sweep 900ms |
| Booking | step contents fade/rise 500–600ms (delay 180ms); day chips 500ms, 35ms stagger, direction-aware; times 450ms, 40ms stagger; summary values `value-in` 600ms; confirmation ring 900ms then tick 600ms; confirmation lines stagger 120ms |
| Footer | section 9.10 |

### 15.4 `ParallaxController`

Client, rendered by the home and experience pages only. One passive scroll listener throttled with rAF: for each `[data-parallax]` element whose parent is within 200px of the viewport, write `--parallax` = (parent centre − viewport centre) × speed; write `--hero-scroll` on `<html>`. Does nothing under reduced motion. Cleans up on unmount.

### 15.5 Hooks

- `useReducedMotion()`: `useSyncExternalStore` over `matchMedia('(prefers-reduced-motion: reduce)')`; server snapshot `false`.
- `useMediaQuery(query)`: same pattern.
- `useInView(ref, options)`: IntersectionObserver subscription returning a boolean (state set from the observer callback is a subscription, which is allowed).
- Use React 19.2 `useEffectEvent` for callbacks inside effects that read the latest state (treatments timer, footer loop) instead of widening dependency arrays.

---

## 16. Performance

Targets (Lighthouse mobile, "Slow 4G" + mid-tier phone, production build): Performance ≥ 90 on every route, LCP ≤ 2.5s, CLS ≤ 0.05, INP ≤ 200ms, TBT ≤ 200ms.

- **Static by default** (Cache Components); only the slots panel and booking flow are dynamic.
- **LCP**: hero portrait with `preload`/`fetchPriority="high"`, correct `sizes`, never hidden by animation.
- **Images**: static imports, `next/image`, explicit `sizes` everywhere; `images.qualities: [75]` (required list in Next 16; add values only if used); AVIF + WebP formats. No image larger than needed (the prototype's WebPs are 1000–1800px wide).
- **Video**: `preload="none"`, poster image, plays only at `lg` without reduced motion; ~2MB, 14s, no audio. Never downloaded on phones.
- **Fonts**: `next/font` self-hosted, two families, minimal weights, `display: swap`.
- **JavaScript**: client components are leaves; no animation or UI libraries; Turnstile loads on `/book` only, lazily. Footer, reveal and parallax controllers are small and share one observer each.
- **Main thread**: every scroll/pointer handler is passive and rAF-throttled; per-frame values go to CSS variables via refs, never React state.
- **Layout shift**: skeletons match final sizes; images have dimensions; the footer wordmark height is reserved before fitting (start with the prototype's `26cqw` height).

---

## 17. SEO and metadata

### 17.1 Global

- `metadataBase` from `SITE_URL`; title template `%s · Cove Dental, Bondi Beach`; default title "Cove Dental · Private dental studio in Bondi Beach".
- `alternates.canonical` per page; Open Graph and Twitter cards from a static `app/opengraph-image.jpg` (1200×630, navy with the logo and headline; create from the hero); `icon.svg` (gold teardrop mark), `apple-icon.png`.
- `robots.ts`: allow all only when `VERCEL_ENV === 'production'`; otherwise disallow all. `sitemap.ts`: every static route + treatment slugs, `lastModified` at build.
- Structured data (`JsonLd` component; escape `<` as `\u003c` per the Next JSON-LD guide): `Dentist` on the home and visit pages (name, url, telephone, address `PostalAddress`, geo, `openingHoursSpecification` from `PRACTICE.hours`, image, priceRange "$$$"); `Person` (jobTitle "Dentist", `worksFor`, `memberOf`) on `/our-dentist`; `BreadcrumbList` on treatment detail pages. Never mark up reviews or ratings.
- Consistent name, address and phone everywhere (local SEO), all from `PRACTICE`.

### 17.2 Page titles and descriptions

| Route | Title | Description |
| --- | --- | --- |
| `/` | Cove Dental · Private dental studio in Bondi Beach | Cosmetic and general dentistry by the water in Bondi with Dr Amara Okafor. Veneers, implants, Invisalign, whitening and gentle everyday care. |
| `/treatments` | Treatments | Veneers, implants, Invisalign, whitening, check-ups and children's dentistry at Cove Dental, Bondi Beach, with fees shown upfront. |
| `/treatments/porcelain-veneers` | Porcelain veneers | Porcelain veneers in Bondi Beach, designed from a 3D scan with a trial smile first. From $1,900 per tooth. |
| `/treatments/dental-implants` | Dental implants | Dental implants in Bondi Beach: implant, abutment and crown. From $5,500 per implant. |
| `/treatments/invisalign` | Invisalign | Invisalign clear aligners in Bondi Beach, including aligners, check-ins and retainers. From $6,900. |
| `/treatments/teeth-whitening` | Teeth whitening | Professional teeth whitening in Bondi Beach, in the chair or at home. From $750. |
| `/everyday-care` | Check-ups and everyday care | Check-ups, cleans and children's dentistry in Bondi Beach. Check-up, scale and clean from $240. |
| `/emergency` | Dental emergency | In pain? Call Cove Dental, Bondi Beach. Call before 10am and we'll do our best to see you the same day. |
| `/our-dentist` | Dr Amara Okafor, dentist | Meet Dr Amara Okafor, the dentist who founded Cove Dental in Bondi Beach. Training, memberships and registration. |
| `/the-experience` | Your first visit | How a first visit to Cove Dental works, from consultation to aftercare, and what we do if you feel nervous. |
| `/fees` | Fees and health funds | Clear fees at Cove Dental, Bondi Beach. $250 consultation with a 3D scan, health fund claims on the spot, and payment plans. |
| `/questions` | Questions | Answers about fees, health funds, nerves, emergencies, parking and children at Cove Dental, Bondi Beach. |
| `/visit` | Visit us | Level 1, 12 Notts Avenue, Bondi Beach. Opening hours, parking, transport and how to reach us. |
| `/book` | Book a visit | Book a consultation or a check-up at Cove Dental, Bondi Beach. Choose a time online and we'll confirm by text. |
| `/privacy` | Privacy policy | How Cove Dental looks after your personal and health information. |
| `/accessibility` | Accessibility | Our accessibility commitment, and how to book another way. |

All fee and address strings in descriptions are generated from content, not typed.

---

## 18. Security, privacy and configuration

### 18.1 Principles

The site stores nothing, so the main risks are spam, abuse of the booking endpoint, leaking patient details into logs or third parties, and XSS through email or JSON-LD.

### 18.2 Environment (`src/env.ts`, `import 'server-only'`)

Parse `process.env` once with Zod; export a typed `env`. Fail fast with a readable error.

| Variable | Required | Notes |
| --- | --- | --- |
| `SITE_URL` | always | canonical origin, e.g. `https://www.covedental.com.au` (placeholder) |
| `BOOKING_MODE` | always | `live` \| `request` |
| `AVAILABILITY_PROVIDER` | `live` | `mock` \| `pms` |
| `BOOKING_SINK` | always | `email` \| `log` \| `fail` |
| `RESEND_API_KEY`, `BOOKING_EMAIL_FROM`, `BOOKING_EMAIL_TO` | sink `email` | |
| `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | always (test keys outside production) | |
| `FORM_TOKEN_SECRET` | always | ≥ 32 random characters |
| `VERCEL_ENV` | set by Vercel | `production` \| `preview` \| `development` |

Production guards (throw at startup): sink must be `email`; `live` requires provider `pms`; Turnstile keys must not be Cloudflare test keys; `SITE_URL` must be https. Commit `.env.example` with every variable and safe dev values; never commit real secrets.

The booking mode reaches the client only as a prop from the server; the only `NEXT_PUBLIC_` variable is the Turnstile site key.

### 18.3 Headers (`next.config.ts`)

```ts
const isDev = process.env.NODE_ENV === 'development'
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "media-src 'self'",
  "font-src 'self'",
  "frame-src https://challenges.cloudflare.com",
  "connect-src 'self' https://challenges.cloudflare.com",
  "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ')
// headers(): Content-Security-Policy, Strict-Transport-Security (max-age=63072000; includeSubDomains; preload),
// X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin,
// Permissions-Policy camera=(), microphone=(), geolocation=(), payment=()
```

Nonce-based CSP is deliberately not used: it forces every page to render dynamically (see the bundled CSP guide). Revisit if third-party scripts are ever added.

### 18.4 Abuse protection

Honeypot, signed timing token, Turnstile, server-side validation, Server Actions' origin check, idempotency through the reference shown in emails, disabled buttons while pending. Optional at launch: a Vercel Firewall rate-limit rule on POST requests to `/book` (configured in the Vercel dashboard; no code or database).

### 18.5 Logging (`src/lib/log.ts`)

The only module allowed to call `console.error`/`console.warn` (lint override). API: `logEvent(name, data)` and `logError(name, error, data)`, where `data` is typed to forbid PII fields (`reference`, `mode`, `outcome`, `status` only). Use `instrumentation.ts` `onRequestError` to log unexpected server errors without request bodies.

### 18.6 Privacy obligations (Australian Privacy Principles)

- Collection notice at the point of collection (13.5).
- Privacy policy lists what's collected, why, who receives it, **overseas disclosure** (Resend: USA; Cloudflare: global; Vercel: USA, with functions in Sydney), access/correction, complaints (practice first, then the OAIC). Placeholder until the practice's own policy is supplied.
- No analytics that identify people. Optional Vercel Web Analytics is cookieless; track only `book_click` (source), `booking_step` (1/2/3), `booking_result` (status). No form values.
- The practice inbox becomes the store of booking requests: recommend a business email account (not personal), and deleting requests once entered into their system (launch checklist).

---

## 19. Hosting, environments and CI

- **Vercel** project with root directory `web/`, framework Next.js, Node 24, function region `syd1`.
- Environments:
  - Development (local): `BOOKING_MODE=live`, `AVAILABILITY_PROVIDER=mock`, `BOOKING_SINK=log`, Turnstile test keys.
  - Preview (each branch): `live` + `mock` + `email` to a test inbox (or `log`), test Turnstile keys; robots disallow; visible placeholders allowed.
  - Production: `request` + `email` (until the practice software is connected), real Turnstile keys, real `SITE_URL`.
- **GitHub Actions** (`.github/workflows/ci.yml`, working directory `web`): install with pnpm (cached) → `pnpm lint` → `pnpm typecheck` → `pnpm test` → `pnpm build` → `pnpm exec playwright install --with-deps chromium webkit` → `pnpm test:e2e` (against `pnpm start`). Upload the Playwright report on failure. Lighthouse CI on `/`, `/treatments/porcelain-veneers` and `/book` with the budgets in section 16 (warn on previews, fail on `main`).
- GitHub repo under `yogesh20031`. Protect `main`: CI must pass.

---

## 20. Tooling and conventions

### 20.1 Scripts (`web/package.json`)

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "next typegen && tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test",
    "check": "pnpm lint && pnpm typecheck && pnpm test",
    "check:launch": "LAUNCH_CHECK=1 vitest run src/content/launch.test.ts"
  }
}
```

(Confirm `next typegen` in the bundled docs; it generates the `PageProps`/route types `tsc` needs. If it differs, use what the docs say.)

### 20.2 TypeScript

`strict: true`, `noUncheckedIndexedAccess: true`, `noFallthroughCasesInSwitch: true`, `noImplicitOverride: true`, `verbatimModuleSyntax: true`, path alias `@/*` → `src/*`. `typedRoutes: true` in `next.config.ts`.

### 20.3 ESLint (`eslint.config.mjs`)

```js
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      // 'never' still allows `as const`; anything else must be narrowed properly.
      '@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
      '@typescript-eslint/ban-ts-comment': ['error', { 'ts-ignore': 'allow-with-description', 'ts-expect-error': 'allow-with-description', minimumDescriptionLength: 15 }],
      'no-console': 'error',
      'import/no-default-export': 'error',
      'react/forbid-dom-props': ['error', { forbid: ['style'] }],
      'react/forbid-component-props': ['error', { forbid: ['style'] }],
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  {
    files: ['src/app/**/{page,layout,loading,error,not-found,global-error,template,default}.tsx',
            'src/app/**/{sitemap,robots,manifest,opengraph-image,icon}.{ts,tsx}',
            '*.config.{ts,mjs,js}'],
    rules: { 'import/no-default-export': 'off' },
  },
  { files: ['src/lib/log.ts'], rules: { 'no-console': 'off' } },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'playwright-report/**']),
])
```

If a rule name or plugin namespace differs in the installed `eslint-config-next`, fix the name; do not drop the rule.

### 20.4 Prettier

`semi: false`, `singleQuote: true`, `printWidth: 110`, `trailingComma: 'all'`. No Tailwind plugin (section 2).

### 20.5 Project agent files

Keep the `AGENTS.md` that `create-next-app` generates (it points agents at the bundled docs). Add to `web/CLAUDE.md`: `@AGENTS.md`, then "Follow ../plan.md. The prototype in ../prototype is the visual source of truth."

### 20.6 Git workflow

Initialise the repository at `dental-site/` (it isn't a git repo yet), with a root `.gitignore` (`node_modules`, `.next`, `.env*` except `.env.example`, `.vercel`, `playwright-report`, `test-results`, `.DS_Store`). One branch per phase (`feat-design-system`, `feat-home-page`, …), one commit per task, messages per section 2.

---

## 21. Testing strategy

### 21.1 Unit (Vitest, colocated `*.test.ts`)

- `lib/booking/time.test.ts` (12.3), `schedule.test.ts` (windows per weekday, closures, lead time, horizon), `availability/mock.test.ts` (determinism, no slot within 2h, Sunday closed), `schema.test.ts` (phone formats `0412 345 678`, `+61412345678`, `(04) 1234 5678` valid; landlines and 9 digits invalid; error messages exact), `form-token.test.ts` (signature, too fast, expired, tampered), `ics.test.ts` (UTC stamps, CRLF, escaping), `reducer.test.ts` (every action; chooseDay clears time; setDetail clears its error), `email-templates.test.ts` (HTML escaping of `<script>` in name and note), `reference.test.ts` (format, alphabet).
- `lib/cn.test.ts` (8.6).
- `content/content.test.ts`: unique slugs/ids; every signature treatment has a price row; banned words (11.6); wording drift (11.3); every image has alt text or is marked decorative; every FAQ group non-empty.
- `content/launch.test.ts` (11.4).

### 21.2 Component (Vitest + Testing Library, jsdom)

`BookingFlow`: choose visit → Continue → day → time → details → submit calls the action with the right hidden fields; failed Continue sets `aria-invalid`/`aria-describedby` and focus; bar label follows the step; request mode shows windows; summary switches between consultation and check-up. `TreatmentsFeature`: click opens row and stops autoplay; toggle label flips. `BeforeAfter`: keyboard changes `aria-valuenow`.

### 21.3 End-to-end (Playwright: Chromium + WebKit, against the production build)

1. Every route returns 200, has one `h1`, no console errors, **no horizontal overflow** at 375, 390, 768, 1024, 1280, 1440, 1920.
2. Header: overlay → solid after the hero; menu opens, traps nothing, closes on Escape with focus returned; mobile bar visible below 720 and hidden while the menu is open.
3. Treatments: with `page.clock`, autoplay advances after 7s; hovering the list pauses; clicking a row stops; Play resumes; reduced-motion context has no autoplay and no toggle; mobile shows the accordion with thumbnails.
4. Before/after (when rendered): arrow keys and drag move the handle.
5. Studio gallery: arrow keys move and open panels.
6. FAQ: opening one closes the other in the same group.
7. Booking, live/mock: hero slot → `/book?day&time` preselected; `?visit=checkup` → summary "Your check-up", 60 minutes, from $240; full submit with sink `log` → confirmation with reference; calendar file from a `timezoneId: 'America/New_York'` context has `DTSTART` equal to the Sydney time in UTC.
8. Booking, request mode (separate project with env): windows shown, no calendar button, confirmation wording.
9. Booking errors: Continue with nothing selected focuses the first option with `aria-describedby="interest-error"`; invalid phone focuses the phone with `phone-hint phone-error`; sink `fail` shows the phone fallback and keeps the typed values.
10. Footer: gets `is-in` when scrolled into view; `--b` changes over time; reduced motion keeps it static.
11. axe scan on every route at 390 and 1440: zero serious or critical violations.
12. Reduced motion: every route renders with all content visible (no element left at opacity 0).

### 21.4 Visual parity with the prototype

`e2e/parity.spec.ts` (manual-review tool, not a pass/fail gate): for each home section and the booking page, capture the prototype (`file://…/prototype/index.html`) and the Next build at 390 and 1440 into `parity/` side by side. Review every pair before closing Phase 4 and Phase 6. Differences must be either fixed or listed in section 3.

### 21.5 Manual checks before launch

iPhone Safari and Android Chrome on real devices (booking flow end to end, the bottom bars, safe-area insets, the tel: and WhatsApp links); VoiceOver pass; keyboard-only pass; Lighthouse on production URL.

### 21.6 Comparing during development

Open the prototype file and the dev server side by side at the same width. Compare spacing, type sizes, colours, motion timing and hover states, not just structure.

---

## 22. Phased build plan

Each task lists what "done" means. Global definition of done for every task: `pnpm check` passes; the affected pages have no console errors and no horizontal overflow; screenshots at 390 and 1440 compared with the prototype; keyboard and reduced-motion behaviour checked; no new placeholder text visible in a production build.

### Phase 0: Repository and tooling (`chore-project-setup`)
1. `git init` at `dental-site/`, root `.gitignore`, `docs/decisions.md`, copy `prototype/SOURCES.md` to `docs/SOURCES.md` (+ implants credit). Done: clean `git status` after first commit.
2. `pnpm create next-app@latest web`: TypeScript yes, ESLint yes, Tailwind yes, `src/` yes, App Router yes, Turbopack yes, import alias `@/*`, **React Compiler no**, AGENTS.md yes. Done: `pnpm dev` serves the starter.
3. Node 24 `.nvmrc`, `engines`, `packageManager`. TS options (20.2). `next.config.ts` (`cacheComponents`, `typedRoutes`, images, headers stub, `poweredByHeader: false`).
4. ESLint rules (20.3), Prettier (20.4). Done: a test file using `style={{}}`, `any`, `as Foo` and `console.log` fails lint (then delete it).
5. Vitest + Testing Library + jsdom; Playwright + axe. Done: one passing unit test and one passing e2e test.
6. CI workflow (19). Done: green run on GitHub.
7. `src/env.ts` with Zod and `.env.example`. Done: missing variable gives a readable startup error.

### Phase 1: Design system (`feat-design-system`)
1. Fonts, `globals.css` tokens and base (8.1–8.2), `motion.css` (15.2). Done: `kitchen-sink` shows type scale and colours matching the prototype.
2. `cn` + tests (8.6).
3. Icons (8.7). Done: every icon visible in kitchen sink, identical to the sprite.
4. UI primitives: `Button`, `ButtonLink`, `TextLink`, `PhotoTag`, `Section`, `SectionHead`, `SplitHeading`, `PageIntro`, `HairlineList`, `VisuallyHidden`, `Placeholder`, `JsonLd`. Done: all variants on the kitchen sink at 390 and 1440, focus rings visible.
5. Hooks (15.5), `RevealController` (15.2), `ParallaxController` (15.4). Done: reveal demo in kitchen sink; reduced motion shows everything immediately; no flicker on load.

### Phase 2: Layout shell (`feat-layout-shell`)
1. Route groups `(home)`, `(site)`, `(booking)` with layouts. Root layout with skip link and `RevealController`.
2. `SiteHeader` (both variants), `NavLink`, `MenuSheet`, `HeaderProgress`, `Logo`. Done: e2e 21.3 item 2 passes.
3. `MobileBar`. Done: visible < 720, hidden when the menu is open.
4. `SiteFooter` + `FooterLight` (9.10). Done: parity with the prototype footer, e2e item 10 passes, wordmark cropped by the phone bar.
5. `not-found`, `error`, `global-error`.

### Phase 3: Content layer (`feat-content-model`)
1. All `content/*.ts` files with types, porting the current prototype copy verbatim, placeholder flags, wording helpers (11.3). Done: `content.test.ts` passes (banned words, wording drift, uniqueness).
2. Images into `src/assets/images` with `content/images.ts`. Done: every image imported statically with alt text.
3. `launch.test.ts`. Done: `pnpm check:launch` fails today (placeholders exist), listing each placeholder.

### Phase 4: Home page (`feat-home-page`)
Build in page order; compare each section with the prototype before moving on.
1. Hero (static parts, `HeroVideo`, `OfferPanel`, `SlotsPanel` + skeleton using the mock provider from Phase 6 task 1: do that task first if needed). Done: LCP image never hidden; Lighthouse LCP ≤ 2.5s locally (throttled).
2. Facts strip.
3. `TreatmentsFeature` + stage + everyday care foot. Done: e2e item 3.
4. Dentist intro.
5. Experience (journey, photos with parallax, amenities).
6. Fees section (consult card, price groups).
7. Smile study + `BeforeAfter` (demo status outside production). Done: e2e item 4.
8. Studio gallery. Done: e2e item 5.
9. Featured questions. Done: e2e item 6.
10. Visit section.
11. Parity review (21.4) for the whole page.

### Phase 5: Inner pages (`feat-inner-pages`)
1. `/treatments` and `/treatments/[slug]` template (+ `generateStaticParams`, metadata, breadcrumbs JSON-LD).
2. `/everyday-care`, `/emergency`.
3. `/our-dentist` (with `Timeline`).
4. `/the-experience`.
5. `/fees`.
6. `/questions`.
7. `/visit`.
8. `/privacy`, `/accessibility`.
9. `BookingBand` on every inner page. Done for the phase: every route passes e2e items 1, 11 and 12.

### Phase 6: Booking flow with the mock backend (`feat-booking-flow`)
1. Domain: `types`, `visits`, `time` (+ tests), `schedule` (+ tests), `availability/mock` (+ tests), `availability/index`.
2. `reducer` (+ tests), `schema` (+ tests).
3. `/book` page shell, `BookingLoader`, `BookingSkeleton`, URL prefill (13.2).
4. Steps 1–3 UI, summary, bar, live and request variants.
5. Errors and focus (13.6).
6. Server Action with sinks `log` and `fail`, form token, honeypot (Turnstile with test keys).
7. Confirmation + calendar file.
8. Done for the phase: e2e items 7, 8, 9 pass in Chromium and WebKit; parity review against `book.html`.

### Phase 7: Booking delivery (`feat-booking-email`)
1. `email-templates` (+ escaping tests), `sink/email` (Resend via fetch, timeout, retry).
2. Production env guards (18.2).
3. Turnstile widget and server verification.
4. Done: on a preview deployment, a real request arrives in the test inbox with correct Sydney times; the acknowledgement arrives; a failed send shows the phone fallback.

### Phase 8: SEO and security (`feat-seo-security`)
1. Metadata for every route (17.2), canonical URLs, OG image, icons.
2. `sitemap.ts`, `robots.ts` (environment-aware).
3. JSON-LD (17.1).
4. Security headers and CSP (18.3). Done: no CSP violations in the console on any route, including Turnstile on `/book`.

### Phase 9: Quality pass (`chore-quality-pass`)
1. Accessibility audit (14): axe clean, VoiceOver and keyboard passes, fixes.
2. Performance (16): Lighthouse budgets on the three key routes.
3. Cross-browser: Safari (macOS, iOS), Chrome (desktop, Android), Firefox, Edge.
4. Copy compliance review against 11.6 (manual read of every page).
5. Refresh `DESIGN.md` from the built site (0.3).
6. Update `PRODUCT.md` (stack is now real; WCAG 2.2 AA).

### Phase 10: Launch preparation (`chore-launch-prep`)
Work through section 23 with the practice. Done when `pnpm check:launch` passes and the practice signs off.

---

## 23. Launch checklist

Content (from the practice):
- [ ] Real practice name, address, phone, WhatsApp number, email, opening hours, closures.
- [ ] Dentist: name, photo (consented), qualifications, memberships, Ahpra registration number, bio, quote.
- [ ] Fees, what's included, item numbers if shown, durations for every visit type, cancellation policy.
- [ ] Health funds list and HICAPS facts; payment plan provider and its terms.
- [ ] Treatment page copy approved by the dentist (suitability, steps, considerations, FAQs).
- [ ] Emergency page copy approved, including the after-hours instructions.
- [ ] Photography: studio, location, team; any before/after only with written consent and unedited.
- [ ] Privacy policy and collection notice from the practice (or reviewed by them), including overseas providers.
- [ ] Social profile URLs (or leave them out).

Technical:
- [ ] Domain connected to Vercel, HTTPS, `www` redirect choice made, `SITE_URL` set.
- [ ] Email sending domain verified with SPF, DKIM and DMARC; `BOOKING_EMAIL_TO` is a business inbox monitored during opening hours.
- [ ] Production env: `BOOKING_MODE=request`, `BOOKING_SINK=email`, real Turnstile keys, new `FORM_TOKEN_SECRET`.
- [ ] `pnpm check:launch` passes. No "placeholder" text anywhere in production.
- [ ] Lighthouse budgets met on production; axe clean; real-device booking test end to end.
- [ ] Google Business Profile NAP matches the site exactly; submit the sitemap in Search Console.
- [ ] Optional Vercel Firewall rate limit on `/book` POSTs.
- [ ] Practice staff briefed: how requests arrive, the reference code, confirming by text within the hour, deleting request emails after entering them in their system.

---

## 24. Later: practice software, SMS, and if a database is ever needed

- **Practice software (live mode).** Most Australian dental practice software either has its own online booking or connects through a booking service. Once the practice names theirs, implement `availability/pms.ts` and a `sink/pms.ts` behind the same interfaces (12.1), switch production to `BOOKING_MODE=live`, `AVAILABILITY_PROVIDER=pms`, `BOOKING_SINK=pms` (keep the email to the practice as a copy). Nothing in the UI changes except that times become exact. Cache availability for at most 60 seconds (`"use cache"` + `cacheLife({ revalidate: 60 })` or per the docs) and always re-check on submit.
- **SMS confirmations.** If the practice wants automated texts instead of manual ones, add an SMS sink (an Australian provider) behind `BookingSink`; update the confirmation copy.
- **A database** is only needed if the practice has no booking software API and wants a staff screen to manage requests instead of email. Then: Postgres hosted in Sydney, one `booking_requests` table, a protected staff page with proper authentication, retention and deletion policy, and an updated privacy policy. Do not add it otherwise.

---

## 25. Questions for the practice (blocking items marked ●)

1. ● Which practice management or booking software do you use, and does it offer online booking or an API? (Decides live vs request mode.)
2. ● Real practice details (name, address, phone, WhatsApp, email, hours, closures).
3. ● Dentist details, registration and photo; is Dr Okafor (or the real dentist) a general dentist? Any registered specialists?
4. ● Fees, inclusions, durations (check-up 60 minutes and children's 30 minutes are placeholders), cancellation policy.
5. ● Who receives booking requests, and can they text patients within the hour during opening hours?
6. Health funds (preferred provider status?), HICAPS, payment plan provider and terms.
7. A real, consented before/after case, or should the smile study stay off?
8. Emergency process: before-10am rule, after-hours number.
9. Privacy policy owner and privacy officer contact.
10. Domain name and email accounts; social media URLs.
11. Photography: can we shoot the studio, or use their existing photos?
12. Parking, bus and studio access facts for the Visit page.
