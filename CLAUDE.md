# luvita-web

Public corporate site for **Luvita** (legal: Luvita Teknoloji Enerji Yazılım
Sanayi ve Ticaret Limited Şirketi, Bodrum). Astro 7 static, TR/EN bilingual,
GitHub Pages, served from **luvita.tr**. See README.md for stack, the domain
configuration and the DNS records.

## Hard rules

- **No GES/solar content in the site body.** The company's solar business is
  presented under a separate brand elsewhere. Never add solar services,
  imagery, or copy here (adr/0003).
- **The full trade name (contains "Enerji") is legal identity, never copy**
  (adr/0003, amended by adr/0005). `LEGAL_NAME` (`src/lib/site.ts`) may appear
  only where it identifies the legal entity: the footer legal block, the root
  entry page's identity block, and `legalName` in the Organization JSON-LD.
  It must never appear in copy that positions the company — headlines, leads,
  product or service text, or a `<meta name="description">`, which is the
  snippet a search result shows. The short brand "Luvita" carries those.
- **No company address in visible copy — not even the city** (LW-17). The
  registered office is a residential address, and as of LW-17 the city is kept
  out of all rendered page text too (root eyebrow and identity block, the
  KVKK/privacy "data controller" line). `LOCATION` (`src/lib/site.ts`) survives
  only in the machine-readable JSON-LD (`OrganizationSchema.astro`), where a
  bank/Google verifier reads it (adr/0005). Never render `LOCATION` in visible
  copy; revisit only when the company has an office or virtual-office address.
- **Product status must be truthful.** `src/data/products.ts` carries a
  `status` field; only shipped products may be marked `'live'`, and
  in-development ones must say so in the copy too. Never imply a product
  exists before it does — banks read this page.
- **No services/consultancy surface.** The site presents Luvita as a product
  company only (adr/0004). Never add a services page, a service menu, an
  engagement-process band, or copy soliciting client projects — that framing
  is what got the company misclassified as an agency. Turnkey work can still
  be accepted; it is simply never advertised here.
- **Zero client-side JS, no external requests.** No client-side analytics,
  no font CDN or any other remote font, no CDN embeds. (The site serves its
  own font files, adr/0007; that is not an external request.) The privacy pages promise no cookies and no
  analytics or tracking scripts in the browser — keep it true. Visits are
  counted only server-side, from Cloudflare's zone HTTP analytics on the
  proxied luvita.tr records (aggregate counts by path, referrer and country;
  founder, 2026-10-26, LW-54), and the privacy and KVKK pages say so. Adding
  any client-side analytics still needs a privacy-copy change first.
  The **one** sanctioned exception is the root page's inline locale-redirect
  script (`src/pages/index.astro`, adr/0006): it sets no cookie, makes no
  external request and loads no library. Every other page stays zero-JS — a
  `<script>` emitted on any other page is a regression.
- **The root URL answers for itself** (adr/0005, adr/0006). `https://luvita.tr/`
  is a real page — the bilingual identity card in `src/pages/index.astro` — and
  never a server-side redirect again. It carries the registered trade name,
  `contact@luvita.tr`, the registry numbers and Organization JSON-LD **in the
  HTML the server sends**, because the reader it exists for is a verifier
  running `curl`, not a browser: the previous stub bounced browsers to `/tr/`
  and showed everything else a blank page, which is the failure mode that cost a
  credit-programme round. Never set `redirectToDefaultLocale: true` again — it
  makes Astro generate the root itself and silently ignore that page. On top of
  that served content, one inline script (adr/0006) forwards **JS browsers** to
  their language (Turkish → `/tr/`, else → `/en/`); no-JS clients and crawlers
  keep the identity card, so verification is untouched. The JSON-LD ships from
  `BaseHead` on every page, since we do not get to choose where a verifier lands.
- Every internal link goes through `withBase()` (`src/lib/url.ts`) or
  `localizedPath()` (`src/i18n/index.ts`). Never hardcode `/luvita-web/` or a
  locale prefix in templates.
- Every page passes its localized slug pair via the layout `paths` prop
  (e.g. `{ tr: 'urunler', en: 'products' }`) — this drives hreflang and the
  language switcher. When adding a page, add BOTH locale variants.

## Conventions

- Node ≥24 (`nvm use`), npm. `npm run check` + `npm run build` must pass
  before pushing. `ci.yml` runs both on every pull request and `deploy.yml`
  runs them again on `main` before publishing; both read the version from
  `.nvmrc`. `main` is unprotected, so the PR run informs — read it.
- Branch naming: `feature/lw-N-slug`; trunk-based, PRs to `main`; deploy on
  merge to main.
- ADRs live in `adr/` in this repo (site-scoped decisions only).
- Company identity constants (address, e-mail, MERSİS) live in
  `src/lib/site.ts` — single source of truth for the footer and contact page.

## Production does not depend on a local machine

The founder's rule for every Luvita repository (2026-12-12): production is as independent of any
local environment as it can be. It is the Twelve-Factor App approach (all twelve factors, listed
at the end of this section) plus infrastructure as code.

Apply each point where it fits this repository. A static site, a library or an app that runs on
the user's own device has no live server, but its build and release still come from CI. Where a
point clashes with an older rule in this file, this section states the goal and the older rule
states today's setup: work towards the goal and don't break today's setup.

- Nothing that runs live needs the founder's Mac, an agent's workspace, or a file that only one
  machine holds.
- Build, test and deploy from the repository through CI (GitHub Actions). A deploy by hand from a
  laptop is the emergency path only, and each use is written down in the release's issue.
- Build once (a container image, or the stack's own artifact) and run that same build in every
  environment. Environments differ only in settings, never in code paths.
- Settings and secrets come from the environment and the hosting platform's secret store (Azure
  Key Vault on Azure, Secret Manager on Google Cloud, the platform's own secrets elsewhere), never
  from a file on one machine. Nothing secret is committed or logged.
- Cloud resources are created and changed from code kept in the repository (Bicep, Terraform or a
  script that is safe to run twice), not by hand in the portal. A step that still has to be done by
  hand is written down in the repository.
- Local development stays easy and is a copy of production for development, never a part of it.
- Where this repository still needs the founder's Mac today (a scheduled job, a token, a deploy by
  hand), that is a known gap, not the model: keep it working, add nothing new that needs it, and
  move it to CI when work touches it.
- A pull request that adds a step only one machine can do (a deploy or release by hand, a setting
  or secret in a local file, a path on one machine, a scheduled job on the Mac) says why in its
  body. The review treats a missing reason as a finding.

Here that pipeline is `ci.yml` on every pull request and `deploy.yml` on `main` (see "Conventions" above).

### The twelve factors here

All twelve Twelve-Factor rules, one line each for this repository. Where a line above already
says it, the list points there. This is a static site on GitHub Pages with no live server, so
several factors say what holds instead.

1. **Codebase:** this repository is the one codebase of the luvita.tr site, and deploys come only
   from `deploy.yml` (a push to `main`, the daily rebuild, or a manual `workflow_dispatch` run).
   Code from another repository is moved here or published as a package, never copied by hand.
2. **Dependencies:** every dependency is declared in `package.json` and pinned by
   `package-lock.json` (`npm ci`), and `.nvmrc` pins Node; nothing is assumed from the Mac.
3. **Config:** the site needs no runtime secrets; build settings live in `astro.config.mjs` and
   identity constants in `src/lib/site.ts`, never in a file on one machine (above).
4. **Backing services:** not a server here: the built site calls nothing at run time (Hard rules).
   GitHub Pages serves it and Cloudflare proxies luvita.tr; `README.md` records the domain and DNS.
5. **Build, release, run:** `deploy.yml` builds `dist/` once on `main` and publishes that exact
   artifact to GitHub Pages (above). Nothing is changed by hand on the live site.
6. **Processes:** not a server here: the site is static files and keeps no state.
7. **Port binding:** not a server here: GitHub Pages serves the files; `npm run preview` binds a
   port only for a local look.
8. **Concurrency:** not a server here: GitHub Pages and Cloudflare carry the load.
9. **Disposability:** not a server here: any deploy can be replaced by the next build of `main`.
10. **Dev/prod parity:** `ci.yml` and `deploy.yml` run the same `npm ci`, `npm run check` and
    `npm run build`, and a local run uses the Node version in `.nvmrc` (above). Known gap: the
    brand and claim check runs only in `ci.yml` on pull requests, so a push to `main` or the daily
    rebuild publishes without it.
11. **Logs:** not a server here: visits are counted only server-side by Cloudflare's zone HTTP
    analytics (Hard rules); the site writes no logs and nothing secret is in the build output.
12. **Admin processes:** one-off and repeated tasks (the daily rebuild, the brand and claim check)
    run from this repository's code through CI, never by hand from a laptop against the live site.

## Design brief

The live site follows round 2 (LW-67, adr/0007); [`DESIGN.md`](DESIGN.md) is
the full specification and `src/styles/tokens.css` the source of truth for
values. Read both before changing any visible UI (the `frontend-design` skill
in `.claude/skills/` applies; this brief and the hard rules above win over it).
Use the token variables, never raw values in components.

- **Character:** products first. The home page shows all three products on the
  first screen, each with its drawn mark, its state line, the problem it
  solves, a real screen (or, until one exists, its mark large; never an empty
  frame) and one text link; then one section per product and the company
  block. Simple, familiar structure; what is Luvita's own sits in the content
  and the marks. Avoid every template sign in `DESIGN.md` section 10 (no boxes
  with shadows, no pill badges, no gradients or glow, no centred slogan block
  with two buttons, no scroll animations).
- **Colour:** white `--c-bg`, ink `--c-ink`, soft `--c-ink-soft` and muted
  `--c-muted` text, `--c-rule`, quiet surface `--c-well`, and one accent, moss
  `--c-accent` (`#3c5a45`; `#9cc0a6` in dark), used on the marks and link
  underlines only. Light by default, dark via `prefers-color-scheme` only (no
  switch, no JS). Measured contrast is recorded in `tokens.css`; body text
  stays at 4.5:1 or more.
- **Type:** self-hosted only (adr/0007): one family for headings and text
  (`--font-sans`, Bricolage Grotesque) and one mono (`--font-mono`, IBM Plex
  Mono) for state lines, dates and the masked example, never for running text.
  Files, sources and licences: `src/assets/fonts/`; `@font-face` rules:
  `src/styles/fonts.css`. **Never a font CDN.** The typeface and the wordmark
  are still open: the family is one token and the wordmark one component
  (`src/components/Wordmark.astro`), so either can change without a redesign.
- **Luvita icon:** the mark "Seat" (founder, 2026-11-17). Its drawing, colours
  and rules live in `luvita-docs/brand/README.md`; read that before touching
  it and never redraw, round, rotate or recolour it here.
  - On a page it appears only in `Wordmark.astro`, always beside the name
    (header and footer), filled with `--c-ink` and `--c-accent`.
  - `public/favicon.svg` is the brand's small drawing, copied unchanged.
  - `public/favicon-96.png`, `apple-touch-icon.png`, `icon-192.png` and
    `icon-512.png` are the full mark on white, made with
    `rsvg-convert -w N -h N -b white luvita-icon.svg`; `site.webmanifest`
    lists the last two.
  - `public/og.png` (1200 x 630) is the icon and the name on white, nothing
    else. Any sentence added to it is copy and needs a founder look.
- **Marks:** one inline SVG per product in `src/components/ProductMark.astro`.
  Nesili: one line weight, `currentColor`, shown in the accent. Umay: its
  brand icon "Two voices" (founder, 2026-11-17), filled with `--c-ink` and
  `--c-accent`. CosmoCrew: its raven "Glide" (founder, 2026-11-17, LW-84), in
  CosmoCrew's own colours, set in that component. Never redraw, mirror,
  rotate or recolour a brand mark here (`luvita-docs/brand/README.md`).
- **State line:** `<state> · improved <month year>`. The state comes from `state` in
  `src/data/products.ts`, the date from `src/data/releases.json` (updated in
  each product's release pull request, never typed in for the page). A date
  older than 120 days is hidden at build time (`src/lib/state-line.ts`; "today"
  is fixed with `LUVITA_TODAY=YYYY-MM-DD`; `npm test`, also run by
  `npm run check`). Holding the rule between merges needs the scheduled daily
  build in `DESIGN.md` section 6, a separate founder-tier workflow change.
- **Copy:** the home page copy lives in `src/data/home.ts`, both locales.
- **Layout:** spacing `--sp-1`…`--sp-9`, widths `--maxw` and `--maxw-prose`,
  rules `--rule-strong` / `--rule-thin`, motion `--ease`/`--dur`. Responsive
  down to 390 px with no horizontal scroll; at 1280 × 720 the whole board is
  visible without scrolling.
- **Other pages** (products, plans, about, contact, privacy) use the new tokens
  and fonts but keep their structure until they are designed (`DESIGN.md`
  section 12); the old token names stay as aliases for them.
- **Hard rules apply to design too:** no external requests (images, icons,
  fonts, embeds), no client-side JS beyond the root redirect script, no solar
  imagery, no services-style sections, no address or city in visible copy.
- Design changes need a founder look (`Founder check: product` or `public`).

## Brand and copy

Brand names, attribution strings, claims and voice rules live in
`AnunnakiCosmoCrew/project-templates/brand/BRAND.md`. Read it live, from the
repository, before writing or changing any copy
(`https://github.com/AnunnakiCosmoCrew/project-templates/blob/main/brand/BRAND.md`);
do not copy its rules here. This file's hard rules win where they are stricter.

## Cloud preview notes

For the `preview-check` skill (`.claude/skills/preview-check/`) after any
visible UI change. `npm run dev` may be refused in auto mode, so build and
serve the static output yourself:

1. `npm run build` (output in `dist/`; `base` is `/`, so no sub-path).
2. Start `npm run preview -- --host 127.0.0.1` in the background, log to the
   scratchpad. Astro's default port is **4321**; read the real port from the
   log, as it moves up if 4321 is taken.
3. Routes: `/` (root identity card — the only page with a script), `/tr/`,
   `/en/`, and the localized pairs `/tr/urunler/` ↔ `/en/products/`,
   `/tr/planlar/` ↔ `/en/plans/`, `/tr/hakkimizda/` ↔ `/en/about/`,
   `/tr/iletisim/` ↔ `/en/contact/`, `/tr/gizlilik/` ↔ `/en/privacy/`,
   `/tr/kvkk-aydinlatma/`, `/tr/nesili-gizlilik/` ↔ `/en/nesili-privacy/`,
   and `/404.html`.
4. Expect zero failed requests and zero console errors; any external request
   is a regression. Stop the server when done.
