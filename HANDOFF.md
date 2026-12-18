# Handoff: ECA website design sample (Haneul Studio)

Written Dec 18, 2026, at the end of the first working session.

## Where the code lives

- **No git repository and no branch.** Nothing is committed or pushed anywhere. This folder was never a repo, and the user didn't ask for one.
- **Folder:** the project was built in a temporary cloud container at `/home/user/eca-sample/`. That container goes away.
- **Copy to keep:** `eca-sample.zip`, which was sent to the user in chat (438 KB, 187 files). It holds the source, the build script and the built `dist/`. Start the next session from that zip, or from a repo if the user makes one from it.
- **Not deployed anywhere.** The user turned down giving a Cloudflare token and asked for the code to download instead.

## Build and preview

The build needs Node 18+ and no npm packages.

```bash
node build.mjs
```

```bash
cd dist && python3 -m http.server 8080
```

Then open http://localhost:8080/ (English) or http://localhost:8080/es/ (Spanish).

To deploy a private preview (the user runs this with their own Cloudflare login):

```bash
npx wrangler pages deploy dist --project-name eca-sample --branch preview
```

Folder layout (more detail in `README.md`):

- `src/layout.mjs`: the URL of every page in both languages, plus the header, the Community dropdown, the footer and the WhatsApp button.
- `src/pages/<key>.<lang>.html`: each page's content, with a front-matter comment on top.
- `src/icons/`: the Lucide and Simple Icons SVGs that are used, with their licenses.
- `public/`: CSS, JS, font, art and `_headers`. Copied to `dist/` as is.

Inside page files, `{{link:key}}`, `{{icon:name}}`, `{{admissions-day}}` and `{{whatsapp}}` are tokens the build fills in. The build stops with an error if a token name is wrong.

## What's done

- **Pages:** 14 pages × 2 languages = 28: Home, About, Our story, Leadership & staff, Admissions, Tuition and fees, Academics, Student Life, Service, Mission trips, Work at ECA, Donate, Parents, Alumni.
- **URLs:** the English ones match the live site. The Spanish ones are under `/es/`.
- **Text:** taken from the public pages of eca.edu.co.
  - Spanish is written in natural Colombian Spanish. The Admissions page reuses the school's own `/admisiones/` text.
  - 5 lines are still flagged `<!-- REVIEW ES -->` (17 fixed on Dec 18; 1 added for the new motto line).
- **Sample rules:**
  - every page has the sample banner and `noindex, nofollow`, plus an `X-Robots-Tag` header in `_headers`;
  - no student photos, only labeled gray placeholders;
  - no files copied from eca.edu.co except the school logo (everything else is linked only);
  - the logo is ECA's real logo from eca.edu.co (Lucas OK'd it on Dec 18).
- **Design:** a spatial, glass-panel style using the brand colors sampled from the live site (navy `#000721` / `#011b3a`, blue `#2e437e`, gold `#f6b02d`). The type is self-hosted Instrument Sans. Animation uses only transform and opacity and turns off with reduced motion.
- **WhatsApp:** `wa.me/573175140602` redirects (302) to WhatsApp's chat page for that number. It hasn't been tapped on a real phone yet.

## Lighthouse results

Mobile, run on a local server on Dec 18, 2026, all 28 pages. One HTML report per page is in `../eca-lighthouse/`; that folder is **not** in the zip.

| | Live site (homepage, Dec 16) | Sample (every page) |
|---|---|---|
| Performance | 59 | 100 |
| Accessibility | 85 | 100 |
| Best Practices | 77 | 100 |
| SEO | 92 | 50–54 |
| Page weight | ~10.7 MB | 112–130 KB |
| LCP | 2.8 s (real users) | 1.1 s (lab test) |

**About SEO:** only two audits fail, and both are expected.
1. `is-crawlable` fails because of the noindex tag the brief asked for.
2. `hreflang` fails because the language links use relative URLs, and Lighthouse wants absolute ones, which need a real domain.

Both go away on a real deployment: remove noindex and use absolute hreflang URLs. Every page has a meta description.

Other checks that passed:
- every internal link and asset resolves;
- each page has one `h1`;
- no sideways scrolling at 375 px or 1280 px;
- tabs on Admissions and Tuition switch by click and by arrow keys.

## What's left

1. **Waiting on ECA or the user** (the full numbered list is in `README.md`, "Placeholders"):
   - photos and photo permission;
   - the ECA logo as a vector file (the sample uses the 600 px PNG from the live site);
   - logos for the accreditations (ACSI, MSA), memberships, partnerships and mission partners;
   - staff and Parent Council photos and names;
   - approval of the new copy I wrote;
   - whether 1st grade belongs in the "Pre-K & Kinder" or "2nd–11th grade" admissions tab (the live labels are images);
   - the English screening dates, which appear only on the Spanish page;
   - Bible translations.
2. **Spanish review:** done on Dec 18, 2026 (second session): 17 flags fixed, 4 left. Two of the four (the hero purpose line and the Statement of Faith) need ECA's official Spanish text from its PEI 2025-26 pasted in; see README, "Spanish lines to review".
3. **Icons and art:** all icons now come from Lucide and Simple Icons (Lucas asked for library icons, Dec 18). The rising-arrow motif from ECA's logo brief is described in the README; the header, footer and tab icon now use ECA's real logo.
4. **Still to check:** tap the WhatsApp button on a phone.
5. **Optional, only if the user asks:**
   - rebuild the pages that are still linked to the live site (Calendars, Uniforms, Transportation, Lunch, Online payments, Financial information, Vacations with a purpose);
   - add blog, event and prayer listings;
   - embed the Vimeo videos (they're link-out play buttons now, to keep pages fast);
   - deploy the preview.
