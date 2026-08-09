# Gautham N Holla — Portfolio

A dark, editorial portfolio built on the **Mercury** design language ("alpine
banking at blue hour"): a near-black onyx canvas, graphite content surfaces,
ivory type, and a single cobalt action colour.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4

---

## Source of truth

Two kinds of reference file live in [`design/`](./design). They are copied in
verbatim and **must not be edited to suit the implementation** — if the app
needs something they don't provide, extend the app, not the reference.

| File | Governs |
| --- | --- |
| `design/DESIGN.md` | Visual direction, components, do's and don'ts |
| `design/tokens.json` | Canonical token values |
| `design/variables.css` | CSS custom properties |
| `design/theme.css` | Tailwind v4 `@theme` block |
| `design/portfolio-content.md` | **All** portfolio content |

Design decisions resolve in that order. Content resolves from
`portfolio-content.md` alone — nothing in this site states a company, date,
project, metric, skill or credential that is not in that file.

## Layout

```
design/                     Reference files (do not edit)
src/
  app/
    layout.tsx              Shell, fonts, metadata, JSON-LD
    page.tsx                Section composition
    globals.css             The design system
    api/contact/route.ts    Contact endpoint
    opengraph-image.tsx     Generated social card
    sitemap.ts robots.ts icon.svg
  components/               One file per section + shared primitives
  data/                     Portfolio content, typed — no copy lives in JSX
```

Content is kept out of components entirely: to correct a date or add a
project, edit `src/data/` and nothing else.

## The design system

`src/app/globals.css` carries the whole system. Its `@theme` block reproduces
`design/theme.css` and adds only what Tailwind needs to make those tokens
reachable as utilities:

- **Line height and tracking descriptors** (`--text-heading-lg--line-height`)
  so `text-heading-lg` carries the supplied leading and letter-spacing. The
  original `--leading-*` / `--tracking-*` names are kept and still resolve.
- **`--font-weight-w360/w420/w480/w530`**, exposing the intermediate weight
  axis as `font-w480`. Headings never exceed 480; 530 is display-only.
- **Named radii** from `variables.css` — `rounded-cards` (12px),
  `rounded-buttons` (32px), `rounded-nav` (40px).

Utilities read in token units: `gap-24` is 24px, `py-112` is 112px, `w-16` is
a 16px icon. The base `--spacing: 4px` (tokens.json → `spacing.unit`) stays
defined so zero-valued utilities such as `inset-x-0` resolve.

### Rules the implementation holds to

- **Cobalt is never text.** `#5266eb` on the onyx canvas is 3.78:1 — below AA.
  It appears only as a button fill (white on cobalt is 4.71:1) and as the
  focus ring. One cobalt action is visible per viewport: the hero CTA, then
  the contact submit. The nav CTA is a ghost button so it never competes.
- **No shadows.** Separation is the one-step lift from `#171721` to `#1e1e2a`.
- **No second accent.** The palette has no semantic red, so an invalid form
  field is marked by border weight (2px, full-strength mist) plus
  `aria-invalid` and a message — never by colour alone.
- **Pill controls.** 32–40px radius on buttons, inputs, tags and nav items.

### Typography

`arcadia` and `arcadiaDisplay` are proprietary. `DESIGN.md` nominates Inter
for `arcadia`; its display substitute (Söhne Breit) is also licensed, so
**Archivo** takes the display role — a variable grotesque whose width axis is
opened slightly (`font-stretch: 105–108%`) to get the wide-set, architectural
quality the type philosophy describes. Both load through `next/font`, so there
is no render-blocking stylesheet and no layout shift.

Swapping in the real faces means changing `--font-arcadia` /
`--font-arcadiadisplay` in `globals.css` and the loaders in `layout.tsx`.
Nothing else references a font.

### Motion

One easing (`--ease-mercury`) and two durations. Sections fade in with a 12px
rise via `IntersectionObserver`, once, then the observer disconnects. Content
is visible in the markup by default — `.no-js` and `prefers-reduced-motion`
both un-hide it, so crawlers and users with JS off or motion reduced never see
blank space.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional, see below
npm run dev
```

| Script | |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

## Configuration

All optional — the site builds and runs with none of it set.

| Variable | Effect when unset |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Metadata, sitemap and robots fall back to a placeholder origin |
| `NEXT_PUBLIC_RESUME_URL` | Every "Download Resume" affordance is **hidden** rather than rendered broken |
| `CONTACT_WEBHOOK_URL` | The contact form falls back to a `mailto:` handoff |

### Resume link

`portfolio-content.md` records that a Google Drive resume link existed in the
original project but not the URL. Rather than invent one, the resume buttons
render only when `NEXT_PUBLIC_RESUME_URL` is set. **Set it to restore the
"Download Resume" action in the hero and contact section.**

### Contact form

`POST /api/contact` validates, enforces length caps, and drops honeypot
submissions. Delivery is opt-in:

- **`CONTACT_WEBHOOK_URL` set** — the payload is forwarded as JSON
  (`{ name, email, message }`). Any endpoint accepting that shape works:
  Formspree, a Zapier/Make hook, or your own service.
- **Unset** — the route replies `501 { configured: false }` and the client
  opens the visitor's mail client, pre-addressed. The form is never a dead
  end, and it never reports a message as sent when it wasn't.

The variable is server-only: it is read inside the route handler and never
reaches the browser. No credentials are committed.

## Verified

Run against the production build in Chromium at 1440 / 1280 / 1024 / 768 /
480 / 375:

- `npm run build`, `npm run lint`, `npm run typecheck` — all clean
- No console errors and no horizontal overflow at any width
- Every interactive control clears the 44×44 touch target floor
- Reduced motion: 43/43 revealed elements render at full opacity
- JavaScript disabled: all 7 sections and all 8 project cards still render
- Keyboard: skip link is first in tab order, focus ring visible throughout
- All text/background pairs meet WCAG AA (lowest is 4.71:1)
