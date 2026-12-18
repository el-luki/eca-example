# ECA website design sample (Haneul Studio)

A private design sample of the El Camino Academy website: the homepage and every main menu page, in English and Spanish (28 pages). It is **not** the official ECA site, and every page says so in a banner at the top.

## Pages

| Page | English | Spanish |
|---|---|---|
| Home | `/` | `/es/` |
| About | `/about/` | `/es/nosotros/` |
| Our story | `/our-story/` | `/es/nuestra-historia/` |
| Leadership & staff | `/meet-our-leadership-staff/` | `/es/liderazgo-y-equipo/` |
| Admissions | `/admissions/` | `/es/admisiones/` |
| Tuition and fees | `/admissions/tuition-and-fees/` | `/es/admisiones/costos/` |
| Academics | `/academics/` | `/es/academico/` |
| Student Life | `/student-life/` | `/es/vida-estudiantil/` |
| Service outreach | `/service/` | `/es/servicio/` |
| Mission trips | `/mission-trips/` | `/es/viajes-misioneros/` |
| Work at ECA | `/work-at-eca/` | `/es/trabaje-en-eca/` |
| Donate | `/donate/` | `/es/donar/` |
| Parents | `/parents/` | `/es/padres/` |
| Alumni | `/alumni/` | `/es/egresados/` |

The English URLs match the live site, so pages can be compared side by side. The menu has About, Admissions, Academics, Student Life, Work at ECA and Donate, plus a Community dropdown with Parents, Alumni and the Staff portal.

These pages are **not** rebuilt, so links to them go to the live eca.edu.co pages:
- Online payments, Financial information
- Calendars, Uniforms, Transportation, Lunch & snacks
- Vacations with a purpose
- The staff portal

## How the project is organized

There are 28 pages, so the header and footer live in one place and a small build script assembles the pages. There are no frameworks and no npm packages; it needs only Node 18 or newer.

```
build.mjs              builds the site into dist/
src/layout.mjs         banner, header, menu, footer, WhatsApp button, and the URL of every page in both languages
src/pages/*.html       page content, one file per page and language (e.g. about.en.html, about.es.html)
src/icons/             icons used on the site (Lucide + Simple Icons, with their licenses)
public/                copied to dist/ as is: CSS, JS, font, art, favicon, _headers
dist/                  the finished site (generated, not committed; this is what you serve or deploy)
```

Inside page files you can use these tokens:

| Token | What it becomes |
|---|---|
| `{{link:about}}` | link to that page in the same language |
| `{{icon:map-pin}}` | inline icon |
| `{{admissions-day}}` | the Admissions Day link |
| `{{whatsapp}}` | the WhatsApp link |

The build stops with an error if a link or icon name is wrong.

## Run it locally

```bash
node build.mjs
```

```bash
cd dist && python3 -m http.server 8080
```

Then open http://localhost:8080/ for English or http://localhost:8080/es/ for Spanish.

## GitHub Pages

This repository deploys itself to GitHub Pages: every push to `main` runs `.github/workflows/pages.yml`, which builds the site with `BASE_PATH=/<repo-name>/` and publishes `dist/`. The site is then at `https://<owner>.github.io/<repo-name>/` (English) and `…/es/` (Spanish).

- **Base path:** a project site lives under `/<repo-name>/`, so the build adds that prefix to every root-relative link and asset. Locally, `BASE_PATH=/eca-example/ node build.mjs` does the same; plain `node build.mjs` builds for the root of a domain.
- **Public:** anyone with the link can open it. Search engines are asked to stay out by the `noindex, nofollow` meta tag on every page. GitHub Pages ignores `_headers`, so the `X-Robots-Tag` header only applies on Cloudflare.
- **To take it down:** Settings > Pages > Unpublish site, or delete the repository.

## Deploy a private preview (Cloudflare Pages)

```bash
node build.mjs
```

```bash
npx wrangler pages deploy dist --project-name eca-sample --branch preview
```

- **Login:** wrangler asks you to log in to Cloudflare the first time.
- **The link:** `--branch preview` gives you a preview link instead of the main URL. Anyone with that link can open it.
- **Search engines:** they're kept out by `<meta name="robots" content="noindex, nofollow">` on every page and an `X-Robots-Tag` header in `_headers`.
- **What gets uploaded:** only `dist/`, so this README and the source files are not published.

## Icons

- **Lucide** (ISC license, https://lucide.dev): about 50 UI icons. Examples: map pin, phone, mail, clock, download, file, check, and the icon tiles on cards.
- **Simple Icons** (CC0, https://simpleicons.org): the Facebook, Instagram and WhatsApp logos.

Only the icons used are copied into `src/icons/` and inlined at build time, so no icon font or script is loaded. To add one, copy its SVG from the Lucide site into `src/icons/` and write `{{icon:name}}`.

## Design tokens

These are at the top of `public/assets/css/site.css`. The colors were sampled by eye from eca.edu.co:

| Token | Hex | Use |
|---|---|---|
| `--navy-900` | `#000721` | banner, footer |
| `--navy-800` | `#011b3a` | text, dark panels |
| `--blue-600` | `#2e437e` | medium ECA blue |
| `--blue-500` | `#3a5897` | lighter blue |
| `--gold-400` | `#f6b02d` | accent: buttons, the path line, dots (never text on white, since it fails contrast) |

**Spatial style:** content sits on glass panels at three depths. Corner radius shrinks with hierarchy: windows 2rem, panels 1.25rem, controls are pills.

**Motion:** only `transform` and `opacity` are animated. With `prefers-reduced-motion: reduce`, nothing moves. Without JavaScript, all content shows; on Admissions and Tuition, both tab panels are simply shown one after the other.

## Icons, art and the rising-arrow motif

Every small icon comes from a library: Lucide (`src/icons/`, plus `public/assets/icons/arrow-up-right.svg` for the button arrow) and Simple Icons for brand marks. Nothing is hand-drawn. To change one, copy another icon from the same Lucide version into `src/icons/` and use `{{icon:name}}`.

| Spot | Icon |
|---|---|
| Profile of a graduate (home) and Student outcomes (About) | book-open, languages, heart-handshake, cross, hand-helping |
| Homepage hero, floating gold disc | send (a paper plane, "fly high") |
| Homepage hero, "Since 1980" chip | church |
| Student Life hero | photo placeholder, like the other pages |

**The motif.** ECA's new identity (from the logo brief) is a dynamic stroke that builds a path and becomes an upward arrow: direction, movement, transcendence. The sample carries that idea with simple gold strokes. It does not recreate the real logo, which still waits on ECA.

- Under the homepage headline and under "1980": a stroke that rises and ends in an arrow (inline SVG in `src/pages/home.*.html`).
- Profile of a graduate: the five stops climb from left to right along a dotted path that ends in an arrow (`public/assets/art/path-profile-wide.svg`; a plain dotted line on phones, `path-profile-tall.svg`).
- Every section title: a small rising mark above it (`public/assets/art/ascent-mark.svg`).
- Gold buttons: an arrow that lifts up and to the right on hover. Reveals rise as you scroll. Only transform and opacity move, and nothing moves with reduced motion on.
- The gold glow behind the hero drifts down and to the right as you scroll, following the reader along the path (`.env__glow`, moved by `site.js`; it stays still with reduced motion on).
- A thin gold line across the top of the window shows how far down the page you are (`.progress`).
- New line by the 1980 closing: "We prepare arrows to fly high and reach far." It comes from the logo brief, so ECA should approve it. The Spanish ("Preparamos flechas para volar alto y llegar lejos.") is flagged for ECA's official wording.

**The logo.** The header, the footer and the browser tab use ECA's real logo, taken from the logo on eca.edu.co (Lucas OK'd this on Dec 18). The files are in `public/assets/brand/`: `eca-logo.png` (gold and blue, for light backgrounds), `eca-logo-light.png` (gold with white letters, for the navy footer), plus `/favicon.png` and `/apple-touch-icon.png` (the gold mark alone). They were cut from the 600 px version of the live logo with a transparent background. If ECA can share the original vector file (SVG or AI), swap it in for even sharper edges.

## Placeholders that need real content or permission

**Photos.** All of these are gray placeholder blocks. Any photo with students needs ECA's written permission.
1. Homepage hero: students at recess
2. Student Life: chapel service
3. About: campus
4. Our story: archive photo from the early years
5. Leadership: six group photos (board, administrative team, academic staff, teacher aides, student services, non-academic staff). The live page shows these as images only, with no names in text.
6. Academics: teacher in a classroom
7. Parents: Parent Council 2026-27 (photo and names; the live page shows this as an image)
8. Alumni: alumni gathering
9. Service: a service outreach visit
10. Mission trips: a mission trip team

**Logos.**

11. ECA logo: now the real logo from eca.edu.co. Ask ECA for the vector original if they have one.
12. Accreditation logos for ACSI and MSA (About, Academics).
13. About, "Memberships" and "Partnerships": the live page shows these only as logo images with no names, so I left four empty logo slots. ECA needs to say which organizations they are.
14. Work at ECA: logos for RCE, TeachBeyond, First Love and MissionNext.

**Videos.** The admissions video (Vimeo 1227805714) and the Work at ECA video (Vimeo 755322830) are shown as play buttons that open Vimeo, instead of an embedded player. This keeps the pages fast. They can be embedded later if wanted.

**Copy I wrote that isn't on the live site (needs ECA's approval):**

15. Homepage:
    - "Faith is not one class on the timetable…"
    - "…so students grow fluent by using it every day."
    - "Five marks of a student who has walked el camino with us."
    - "Since 1980, serving Christian families in Bogotá"
    - "See student life"
16. Student Life: the one-line descriptions under each formation item and each daily-life item, the section intros, and the whole "A week at ECA" strip. That strip is an illustrative layout, not ECA's real schedule, and the page says so.
17. Our story: the subtitle "Training for Life since 1980" and the intro line.
18. Academics:
    - the subtitle "Accredited, bilingual, Christ-centered" and the intro line;
    - the three stage titles ("Early years", "PreK to 1st grade", "From 2nd grade"), which split the live site's one paragraph into steps.
19. Admissions: the line "Choose the grade your child is applying to."
20. Donate: the heading "Behind each of these moments" (split from the live sentence).
21. Parents: the intro line "Everything ECA families use during the school year, in one place."
22. Alumni: the intro line and the one-line descriptions on the three cards (the live page has only the three buttons).
23. Leadership: the closing "Teach with purpose" box linking to Work at ECA.
24. Service: the heading "Responding to real needs".
25. Mission trips: the closing "Service all year long" box.
26. Tuition: the line "Ministry families: contact the admissions office for your rates." The live page names three categories (business, ministry, employer-funded) but only publishes tables for two.

**Content to confirm:**

27. **Admissions tab names:** "Pre-K & Kinder" and "2nd–11th grade". On the live site these labels are images. I took the ranges from the page's anchors (`pk-k`, `2-11`), so confirm where 1st grade belongs. The live Spanish `/admisiones/` page titles the second process "proceso de primero a undécimo", which suggests 1st grade belongs with the older group.
28. **English screening dates:** the Spanish admissions page lists the dates (January 27, February 24, March 24, 3–5 p.m.). The English page doesn't, so I left them out of English too. ECA should decide whether to add them.
29. **Our story:** the live timeline ends at 2000. ECA may want to add later milestones.
30. **Mark 12:30–31 quote on Student Life:** the English is a common modern wording and the Spanish is RVR1960. Confirm which translations ECA uses.
31. **PDFs and forms:** the fact sheet, handbook, school profile and so on are linked on the live site, not copied. Several are English only, but the Spanish pages link to them too.

**Spanish lines to review:** 5 `<!-- REVIEW ES -->` flags are left (17 were fixed on Dec 18, 2026, and one was added for the new motto line). Search for them in `src/pages/*.es.html`:

| File | What's left |
|---|---|
| home | The hero line is ECA's purpose statement. ECA's official Spanish version is in its PEI 2025-26 ("Declaración de propósito"); paste that exact text in. |
| about | The Statement of Faith. ECA's official Spanish version is in the PEI 2025-26 ("Declaración de fe", eight pillars); paste that exact text in. |
| student-life | Mark 12:30–31 is RVR1960; ECA's documents don't say which translation it uses. |
| home (closing) | The new motto line from the logo brief, "Preparamos flechas para volar alto y llegar lejos." Use ECA's official Spanish if it exists. |
| tuition | The category names (empresarial, ministerial, financiada por el empleador); ECA doesn't publish them in Spanish. |

Choices made on Dec 18 that follow ECA's own Spanish PEI: the motto stays in English ("Training for Life"), the value is "Respeto y honor", the fifth graduate trait is "Liderazgo servicial", and the language model is "inmersión en inglés de salida temprana (early exit)" with "técnicas de instrucción estructuradas y contextualizadas". "Service outreach" is now "Servicio a la comunidad" everywhere (not "servicio social", which in Colombia means the required grade 10–11 hours). Middle School and High School keep their English names, with ECA's "escuela media" and "escuela alta" in the text, because ECA's grade split (5–8, 9–12) doesn't match Colombia's "básica secundaria". Links to English-only PDFs and forms now say "(en inglés)".

The Spanish Admissions page reuses the school's own wording from its live `/admisiones/` page wherever that existed.

## Checks done (Dec 18, 2026)

- **Lighthouse 13, mobile, local server, all 28 pages:** Performance 100, Accessibility 100, Best Practices 100. Each page is 112–130 KB, with LCP 1.1 s. The reports are in `../eca-lighthouse/`, one per page.
- **Why SEO is 50–54:** two audits fail, both expected. One is the noindex tag; the other is hreflang, which needs absolute URLs and so a real domain.
- **Links and headings:** every internal link and asset resolves, and each page has exactly one `h1`.
- **Layout:** no sideways scrolling at 375 px or 1280 px on any page.
- **Tabs (Admissions, Tuition):** they switch by click and by arrow keys, and they wrap onto two rows on phones.
- **WhatsApp:** `https://wa.me/573175140602` redirects to WhatsApp's chat page for that number. Tap it once on a phone to confirm it opens the chat.
- **Files from eca.edu.co:** only the school logo (Lucas OK'd it on Dec 18). No other images are copied, and there are no student photos.
