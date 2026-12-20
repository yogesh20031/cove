---
name: Cove Dental
description: A private dental studio on the water, set in night-sea navy, ivory and champagne hairlines.
colors:
  navy: "#0f1e33"
  navy-deep: "#0a1626"
  navy-line: "rgb(200 169 106 / 0.28)"
  navy-hover: "#1a2d47"
  gold: "#c8a96a"
  gold-soft: "#dcc59a"
  gold-text: "#8a6a2e"
  gold-text-sand: "#795b23"
  ivory: "#faf7f2"
  sand: "#f2ece2"
  paper: "#ffffff"
  ink: "#0f1e33"
  ink-soft: "#3d4a5c"
  on-navy: "#faf7f2"
  on-navy-soft: "rgb(250 247 242 / 0.74)"
  on-navy-label: "#e9dfcc"
  rule: "rgb(15 30 51 / 0.14)"
  error: "#a3402a"
  error-blush: "#f3b9a6"
typography:
  display:
    fontFamily: "Cormorant Garamond, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(3.25rem, 8.2vw, 6rem)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Cormorant Garamond, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(2.5rem, 5vw, 4.25rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Cormorant Garamond, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(1.6rem, 2.2vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  quote:
    fontFamily: "Cormorant Garamond, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(1.6rem, 2.6vw, 2.2rem)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Manrope, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  body-lede:
    fontFamily: "Manrope, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Manrope, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    lineHeight: 1.4
  button:
    fontFamily: "Manrope, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.01em"
rounded:
  none: "0"
  full: "50%"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  section: "clamp(5rem, 11vw, 9.5rem)"
  section-head: "clamp(3rem, 6vw, 5rem)"
  row: "1.75rem"
  stack: "1.25rem"
  wrap: "1320px"
  wrap-wide: "1480px"
  header: "84px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 1.75rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.gold-soft}"
    textColor: "{colors.navy}"
  button-primary-sm:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "2.75rem"
  link-gold:
    textColor: "{colors.gold-text}"
    typography: "{typography.button}"
  link-gold-on-navy:
    textColor: "{colors.gold}"
    typography: "{typography.button}"
  input-underline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.85rem 0"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.5rem 1rem"
    height: "2.75rem"
  chip-selected:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
  slots-panel:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
    rounded: "{rounded.none}"
    padding: "1.75rem"
    width: "26rem"
  compare-grip:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.gold}"
    rounded: "{rounded.full}"
    size: "3.25rem"
  mobile-bar-book:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    height: "3.5rem"
---

# Design System: Cove Dental

## Overview

**Creative North Star: "The Studio on the Water"**

Cove Dental reads as a private studio by the sea at dusk, not a clinic. Night-sea navy owns whole regions of the page (the hero, the smile study, the visit band, the menu sheet, the footer), ivory owns the reading sections and the booking form, and a sand tint of ivory marks the experience band. Colour arrives in large territories, never as scattered cards; a section is one material from edge to edge.

Champagne gold is jewellery, not paint. It draws the 1px rules, the icons, the selected chip, the comparison grip and the one primary button. Cormorant Garamond carries the voice at display scale; Manrope stays small, calm and legible underneath it. Corners are square, photography runs full-bleed, and depth comes from the sea photography and the navy washes over it rather than from stacked surfaces.

Density is low and deliberate: long section padding, lists divided by hairlines instead of boxed into cards, and one action per region. Motion is slow and settling, a single long ease-out curve that lets things arrive and rest. The visual anti-reference is the category default: the teal split hero with a dental chair, a stock smile and a row of icon cards. No clinical imagery anywhere.

**Key Characteristics:**
- Whole-region colour: navy, ivory and sand bands; the booking summary is the one navy panel on ivory.
- Champagne gold only for hairlines, icons, selected states and the primary button.
- Cormorant Garamond 500 at display scale over small, calm Manrope.
- Square corners; circles only for the grip, the success mark and the logo mark.
- Hairline-divided lists (treatments, fees, credentials, journey, hours) instead of card grids.
- Full-bleed sea photography with directional navy washes.
- One slow ease-out curve for every transition.

## Colors

A night-sea and ivory palette with a single champagne accent that behaves like a fine line rather than a fill.

### Primary
- **Champagne Gold** (`gold`): the one accent. Primary button fill, 1px rules on navy (as `navy-line` at 28% alpha), icons, the comparison handle and grip, the chosen option's mark, the consent tick, the success ring, text selection and the scrollbar thumb. Used as text only on navy, where it passes contrast.
- **Pale Champagne** (`gold-soft`): hover fill for the gold button. Nothing else.
- **Antique Gold Ink** (`gold-text`): the gold that may be read on ivory (4.7:1). Text links, treatment meta, dentist role, credential terms, journey numerals, amenity icons, the fund-point dash, and the focus ring on light grounds.
- **Antique Gold Ink, Sand** (`gold-text-sand`): the same role, deepened to 5.4:1 for the sand band. The `gold-text` token is retinted to it inside that band only.

### Neutral
- **Night-Sea Navy** (`navy`): the dominant dark. Owns the hero, smile study, visit band, solid header, menu sheet, mobile contact bar and footer; the booking summary; selected chips and options; image captions. Also the text colour on gold. `navy-hover` is the hover fill of navy buttons.
- **Deep Tide** (`navy-deep`): the base of every navy wash over photography (as alpha gradients) and the empty ground behind the comparison images.
- **Gold Hairline on Navy** (`navy-line`): every divider, panel border and outline-button stroke on navy.
- **Paper** (`paper`): the fill of an unchosen booking option, so it reads as pressable on ivory.
- **Warm Ivory** (`ivory`): page background and every reading section, including the dentist. Also the light text colour on dark (`on-navy`).
- **Sand** (`sand`): the experience band only; a tint of ivory that separates the journey from the sections around it without introducing a new hue.
- **Ink** (`ink`): body and heading text on ivory; the same value as navy, so type on ivory is the sea's own colour.
- **Slate Ink** (`ink-soft`): secondary text on ivory (8.4:1): section intros, descriptions, bios, fee sublines.
- **Ivory Mist** (`on-navy-soft`): secondary text on navy: ledes, notes, hints, footer links at rest.
- **Shell** (`on-navy-label`): small labels on navy (field labels, the header's emergency label, the menu-sheet phone). Champagne is too thin at label size, so labels stay ivory-family.
- **Ink Rule** (`rule`): every hairline divider on ivory and sand.
- **Brick** (`error`) and **Coral Blush** (`error-blush`): validation on light and navy grounds. The only non-world hues.

### Named Rules
**The Region Rule.** A colour owns a whole band, edge to edge. Navy, ivory and sand are section materials; nothing on ivory gets a navy or gold filled card to make it stand out. The one exception is the booking summary, which follows the form down the page.

**The Jewellery Rule.** Champagne gold appears as lines, icons, the selected state and the one primary button per region. It is never a background band, never body copy, and never text on ivory; on light grounds use `gold-text` (or `gold-text-sand` inside the sand band).

**The Label Shell Rule.** Small labels on navy use Shell (`on-navy-label`), not champagne. Champagne at 0.85rem on navy reads as decoration, not information.

## Typography

**Display Font:** Cormorant Garamond (with Iowan Old Style, Palatino Linotype, Georgia, serif)
**Body Font:** Manrope (with Helvetica Neue, Arial, sans-serif)

**Character:** A high-contrast garamond speaks in large, slow phrases; a quiet geometric sans does the informational work beneath it at small sizes. The serif is the voice, the sans is the receptionist.

### Hierarchy
- **Display** (500, `display`, 0.98): the hero headline only. Balanced wrap, bottom-left over the photo.
- **Headline** (500, `headline`, 1.02): section headings (h2). Paired at desktop with an intro paragraph in the right column, bottom-aligned.
- **Title** (500, `title`, 1.1): h3 inside sections, journey step names, the slots panel title (1.6rem). Treatment names run larger, clamp(1.9rem, 4.2vw, 3.4rem), as the list's own headline; fee-table row headings use Cormorant at clamp(1.35rem, 2vw, 1.6rem); the address name at 1.5rem.
- **Quote** (500, `quote`, 1.3): the dentist's pull quote, with a 1px gold left rule.
- **Body** (400, `body`, 1.65): all running copy. Measures held at 28 to 34rem.
- **Body Lede** (400, `body-lede`): section intros and the smile-study copy; the hero lede scales to clamp(1.05rem, 1.4vw, 1.2rem).
- **Label** (600, `label`): field labels, credential terms, treatment meta, journey numerals, panel links. Sentence case, no tracking.
- **Button** (600, `button`, +0.01em): buttons and text links.

Numerals in slots, fees, hours, chips and step numbers use tabular figures; Cormorant fee headings use lining figures.

### Named Rules
**The Serif Speaks Rule.** Cormorant Garamond is only used at 1.35rem and up, at weight 500. Manrope never goes above 1.2rem. If a line needs to be loud, it is serif; if it needs to be read quickly, it is sans.

**The Sentence Case Rule.** Labels are sentence case and untracked. Uppercase tracked text is limited to the logo's "Dental" wordmark, the Before/After image tags and day abbreviations inside date chips; headings are never preceded by a small uppercase label.

## Layout

Content sits in a centred wrap (`wrap`, with `gutter` on each side); the header, hero content and hero panel use the wider `wrap-wide`. Sections are full-bleed colour bands with `section` vertical padding, so the bands themselves are the layout's large rhythm. Section heads stack on mobile and become a two-column pair (heading left, intro right, aligned to the bottom) from 900px, with `section-head` space before the content.

Two-column sections use asymmetric minmax splits rather than equal halves, for example the treatment list against its stage (1.4fr / 0.8fr) and the booking form against its summary (1.5fr / 0.75fr, the summary sticky).

The inner rhythm repeats a small set of steps: 1.75rem between form rows and around panels (`row`), 1.25rem for stacked heads and minor gaps (`stack`), 2.5rem before and after definition lists, and 3 to 6rem between grid columns as the viewport grows.

The fixed header is `header` tall and is the scroll-padding offset. Below 720px (`md`) a fixed bottom contact bar (book, chat, call) keeps emergency one tap away, and `/book` swaps in its own bar below 960px; from 720px the phone and book button are in the header; from 1120px (`xl`) the nav replaces the menu sheet. Breakpoints: 40, 45, 60, 70 and 90rem.

## Elevation & Depth

Flat by default. Depth comes from photography and navy washes (bottom, left and top gradients of `navy-deep` at 10 to 94% alpha), and from the alternation of section materials. Panels on photography (the slots panel, image captions) are near-opaque navy with a gold hairline, not lifted cards. The header begins as a navy-to-transparent gradient and turns solid navy with a 1px gold hairline beneath it once scrolled.

### Shadow Vocabulary
- **Grip lift** (`box-shadow: 0 10px 30px -8px rgb(0 0 0 / 0.5)`): the comparison slider's gold grip, so it separates from the photograph.
- **Header hairline** (`box-shadow: 0 1px 0 var(--navy-line)`): the solid header's bottom rule.

### Named Rules
**The Over-Image Rule.** A soft, diffuse shadow is allowed only on an element that floats over photography or follows the pointer. Everything resting on a section band is flat and separated by hairlines.

## Shapes

Square corners everywhere (`rounded.none`): buttons, inputs, chips, panels, captions, images. The only curves are true circles (`rounded.full`): the comparison grip, the booking success ring, and the logo mark, a 1px gold teardrop rotated -45deg. Borders are always 1px: gold (`navy-line` or solid `gold`) on navy, `rule` on ivory and sand. Inputs are a single bottom rule rather than a box. The dentist portrait carries an offset 1px gold frame (inset 1.25rem, shifted down and right) behind it; it is a line, not a shadow. Photography fills its frame with `object-fit: cover` at fixed aspect ratios (4:5 portraits, 3:4 experience, 4:3 location, 16:10 comparison).

### Named Rules
**The Hairline Rule.** Every division is a 1px line. Lists of treatments, fees, credentials, journey steps, hours and case details are separated by rules above and below, never boxed into cards.

## Components

### Buttons
Confident, flat and square; the one gold object in a region.
- **Shape:** square (`rounded.none`), 1px transparent border.
- **Primary:** `gold` fill, `navy` text, `button` type, 3.25rem tall with 1.75rem horizontal padding. Trailing arrow icon at 1.1em.
- **Hover / Focus:** fill eases to `gold-soft` over 250ms; the arrow nudges 2px up-right; active presses down 1px. Focus is a 2px outline at 3px offset, `gold` on dark grounds and `gold-text` on light.
- **Small:** 2.75rem tall, 1.25rem padding, 0.875rem text, in the header.
- **Disabled / submitting:** 60% opacity, progress cursor.
- **Outline (contact):** on navy, 2.75rem tall, 1px `navy-line` border that turns solid gold on hover, gold icon.

### Text Links
- **Style:** `gold-text` on ivory (`gold` on navy), weight 600, 1px underline at 0.35em offset in 40% of the link colour, becoming solid on hover.

### Chips
- **Style:** square, `paper` fill with a 1px `rule` border, 3rem minimum height, tabular figures. Day chips stack a small uppercase weekday over a serif date and the number free.
- **State:** hover darkens the border; selected fills `navy` with `on-navy` text; taken drops to 45% ink and is struck through.

### Inputs / Fields
- **Style:** transparent, bottom border only (ink at 30%), square, `lead` type in `ink`, with a floating label in `gold-text` once filled.
- **Focus:** the bottom rule turns navy, with a 1px navy underline shadow.
- **Error:** bottom rule and message in `error`.
- **Consent checkbox:** 1.25rem square, ink 40% border, fills navy with a gold tick when checked.

### Navigation
- **Desktop:** five links at 0.9rem in `on-navy-soft`, brightening to `on-navy` on hover; visible phone with a Shell "Dental emergency?" label; small gold button.
- **Mobile:** a "Menu" toggle whose two 1px bars rotate into a cross; a full-height navy sheet with Cormorant links at 2.25rem divided by gold hairlines, a full-width gold button and the emergency phone at its foot.
- **Mobile contact bar:** fixed bottom bar below 720px: a gold "Book a consultation" cell and two 3.5rem icon cells divided by gold hairlines.

### Open Slots Panel (signature)
A near-opaque navy panel (92%) with a gold hairline, bottom-right of the hero. Title in Cormorant, a note in `on-navy-soft`, then rows of day, time (tabular, 600) and a gold arrow, each divided by a gold hairline and turning gold on hover. Selecting a row opens `/book` with that slot chosen.

### Smile Comparison (signature)
A 16:10 image with a before layer clipped by a 1px gold handle. The grip is a 3.25rem navy circle with a 1px gold ring and gold grip icon; it scales to 1.08 while dragging and the handle eases back over 500ms when released. Before/After tags are small uppercase tracked labels (0.75rem, 600, 0.16em) on 72% navy.

### Treatment Feature (signature)
A hairline-divided list of Cormorant treatment names beside a large stage image. One row is open at a time and the stage follows it. On wide screens the rows open in turn, with a gold line filling as the timer; the timer waits under the pointer or keyboard focus, stops once the visitor chooses, and has a Pause control. No timer on phones or with reduced motion.

### Studio Gallery
Photographs of the studio as tall slices; the chosen one widens. Click, tap or arrow keys.

### Booking Steps
Three numbered hairline rows on ivory (visit, time, details). The open one expands; a finished one keeps its answer and a "Change" link; one not yet reached is at 50% ink. The navy summary sits beside them, and below 960px a bottom bar carries the choice and the next action.

### Footer Wordmark
A midnight navy close crossed by a slow shaft of champagne light, with "Cove" set across the full column in letters that catch the same light. It holds still with reduced motion. Adapted from the 21st.dev "Beam Wordmark Footer" (Kedhareswer, MIT).

## Do's and Don'ts

### Do:
- **Do** give each section one material (navy, ivory or sand) edge to edge, and change material between neighbouring bands.
- **Do** use `gold-text` for any gold you expect to be read on ivory, and `gold-text-sand` inside the sand band.
- **Do** separate list items with 1px rules above and below (`rule` on light, `navy-line` on navy).
- **Do** keep corners square; use a full circle only for a grip, a status ring or the logo mark.
- **Do** use the single `ease-out` curve (cubic-bezier(0.16, 1, 0.3, 1)) for every transition, and collapse motion under `prefers-reduced-motion`.
- **Do** keep the emergency phone reachable in one tap at every width (header from 720px, bottom bar below).
- **Do** use tabular figures for times, prices, hours and step numbers.

### Don't:
- **Don't** use the category default: a teal split hero, a dental chair, a stock smile or a row of icon cards.
- **Don't** use clinical imagery (chairs, drills, instruments, gloved hands); the sea and the studio carry the photography.
- **Don't** fill a background band or a card with champagne gold, or set body copy in it.
- **Don't** put a small uppercase label above a heading; headings stand on their own.
- **Don't** add drop shadows to anything resting on a section band; shadows belong only to elements floating over photography or following the pointer.
- **Don't** set Manrope above 1.2rem or Cormorant below 1.35rem.
- **Don't** round rectangular corners.
