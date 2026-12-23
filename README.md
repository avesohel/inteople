# Inteople.com

The website for **Inteople** — a parent technology company that engineers intelligent digital
platforms, AI products and connected ecosystems, and builds and operates its own ventures across
healthtech, edtech, fintech and IoT.

It is a **static site**: plain HTML, CSS and vanilla JavaScript with **no build step** (plus two
Netlify Functions for careers applications). Push to
the default branch and Netlify deploys automatically (`publish = "."`).

> **Key mental model:** because `publish = "."`, **a folder's path _is_ its public URL**, and all
> assets are referenced by **absolute URL** (`/assets/...`), not by relative file path. So `/company/about/`
> is live at `inteople.com/company/about/` simply because the folder sits there. Moving a folder
> changes its URL — keep this in mind before relocating anything.

---

## Repository structure

```text
inteople/
├── index.html              # Homepage (LIVE at inteople.com/) — current v1 marketing homepage
│
│   ── Main site pages (each folder = its public URL) ──
├── company/about/          # /company/about/
├── careers/                # /careers/ (+ internship-2027, privacy)
├── netlify/                # Functions for the application form (not served)
├── services/               # /services/  (+ ai-ml, software-engineering, iot-embedded, cloud)
├── products/               # /products/  (+ healodex, edunation, replyflow, pallishokti)
├── work/                   # /work/      (+ per-case-study folders)
├── insights/               # /insights/  (blog + per-article folders)
├── trust/  privacy/  terms/ # /trust/, /privacy/, /terms/
├── vc/                     # /vc/*  digital business cards (one HTML page per person)
│
│   ── Shared design system & assets (ONE home for everything reusable) ──
├── assets/
│   ├── styles/             # Design system: tokens.css → base.css → page CSS
│   ├── scripts/            # home.js (v2 interactions), config.js, vendor/
│   └── images/             # brand/ icons/ products/ team/ qr/
│
│   ── Staging ──
├── preview/index.html      # NEW (v2) homepage, STAGED + noindex. Not live until promoted.
│
│   ── Subdomain sites ──
├── sites/
│   ├── edu/                # edu.inteople.com  (also served at inteople.com/edu/)
│   └── brdb/               # brdb.inteople.com (placeholder — coming soon)
│
│   ── Archived versions ──
├── archive/
│   └── v1/                 # Assets used ONLY by the old homepage (styles/main.css, scripts/main.js)
│
│   ── Tooling & docs (not deployed as pages) ──
├── scripts/generate-qr.py  # Regenerates virtual-card QR codes
├── docs/                   # AUDIT.md, FOUNDATION.md, PAGES.md (planning & architecture)
│
│   ── Config ──
├── netlify.toml            # Headers, caching, redirects, subdomain rewrites
├── sitemap.xml  robots.txt  site.webmanifest
└── README.md
```

**Where do I put a new thing?**

| I'm adding…                     | Put it in…                                                  |
| ------------------------------- | ----------------------------------------------------------- |
| A new top-level page            | `folder-name/index.html` (the folder becomes the URL)       |
| A shared style / script / image | `assets/styles/`, `assets/scripts/`, `assets/images/`       |
| A new subdomain venture         | `sites/<name>/` + a rewrite in `netlify.toml`               |
| A business card                 | `vc/<slug>.html` + the person in `assets/scripts/config.js` |
| A planning/architecture doc     | `docs/`                                                     |

---

## URL ↔ source mapping

Most URLs map straight to a folder. The exceptions are handled by `netlify.toml`:

| Public URL                         | Served from                     | Mechanism                            |
| ---------------------------------- | ------------------------------- | ------------------------------------ |
| `inteople.com/`                    | `index.html`                    | direct                               |
| `inteople.com/company/about/` etc. | `company/about/index.html` etc. | direct (folder = URL)                |
| `inteople.com/vc/alisohel`         | `vc/alisohel.html`              | pretty-URL redirect                  |
| `inteople.com/edu/`                | `sites/edu/`                    | rewrite `/edu/* → /sites/edu/:splat` |
| `edu.inteople.com`                 | `sites/edu/index.html`          | subdomain rewrite (inert until DNS)  |
| `brdb.inteople.com`                | `sites/brdb/index.html`         | subdomain rewrite (inert until DNS)  |
| `inteople.com/assets/*`            | `assets/`                       | direct + long-cache header           |
| `inteople.com/preview/`            | `preview/index.html`            | direct (noindex — staging)           |

---

## Shared design system

All reusable styling lives in **`assets/styles/`** and layers in one direction:

1. **`tokens.css`** — CSS custom properties: colours (navy `--brand` + coral `--accent`), fluid
   type scale, 4px spacing scale, radii, shadows, containers, motion. The single source of design truth.
2. **`base.css`** — reset, typography, buttons (`.btn` system), layout primitives (`.container`,
   `.section`), reveal-on-scroll, accessibility helpers.
3. **Page/section CSS** — `home.css` (site chrome: header, footer, hero), plus `about.css`,
   `services.css`, `products.css`, `work.css`, `insights.css`, `trust.css`.

**`assets/scripts/home.js`** powers shared behaviour on the v2 pages: sticky header, mobile nav,
reveal-on-scroll, animated counters, and the hero canvas. Every v2 page loads
`tokens.css → base.css → home.css` then its page-specific CSS, and `home.js` at the end.

Products theme by overriding only the `--accent` token slot (see `products.css` `.theme-*` classes).
Deeper rationale is in [`docs/FOUNDATION.md`](docs/FOUNDATION.md).

---

## Versioning convention (v1 → v2 → v3…)

The site is rebuilt in generations. The rule that keeps URLs stable and history clean:

- **The current generation lives at root** with real URLs (`/`, `/company/…`, `/services/…`).
- **The prior generation is archived** under `archive/v<n>/` — kept for reference, `Disallow`ed in
  `robots.txt`, never linked publicly.
- **The next generation is staged** under `preview/` (noindex) until signed off.

**Going live with a new version:**

1. Move the outgoing homepage + its version-only assets into `archive/v<n>/`.
2. Promote `preview/index.html` → root `index.html`.
3. Update any version-only references; keep all public URLs unchanged.
4. Add the new pages to `sitemap.xml`.

Today: **v1** = the live homepage at root (assets in `archive/v1/`). **v2** = the rebuilt inner
pages (already at root URLs) + the staged homepage in `preview/`, all on the shared `assets/`
design system.

---

## Subdomains

Each subdomain venture is a folder under `sites/` served by a rewrite in `netlify.toml`:

- `edu.inteople.com` → `sites/edu/` (also reachable at `inteople.com/edu/`).
- `brdb.inteople.com` → `sites/brdb/` (placeholder page).
- `edu.inteople.com/aliza` → `sites/edu/aliza/` (also at `inteople.com/edu/aliza/`): a personal study
  planner, `noindex` and not in the sitemap. Progress is saved by `netlify/functions/aliza.mjs` in the
  private `aliza-study` Blobs store, behind the family password in `ALIZA_PASSWORD`.

Subdomain rewrites stay **inert** until the Netlify domain alias + DNS CNAME exist — adding the
rule early is harmless. To add another subdomain: create `sites/<name>/index.html`, then add a
`https://<name>.inteople.com/ → /sites/<name>/index.html` rewrite. Subdomain pages use the same
`/assets/` design system, so they stay on-brand for free.

---

## Editing links & contact details

Shared links, contact info, social handles and the people behind the business cards live in
**[`assets/scripts/config.js`](assets/scripts/config.js)** (`window.INTEOPLE`), consumed by the v1
homepage and the `vc/*` cards.

- On the v1 homepage, `main.js` fills any element with a `data-link="<path>"` attribute from the
  config (e.g. `data-link="contact.email"` sets a `mailto:` link).
- Each `vc/*.html` reads its person from `window.INTEOPLE.people["<slug>"]`.

> **SEO note:** homepage nav and product cards are real `<a href>` anchors so crawlers can follow
> them; `config.js` holds the canonical copies. If you change a URL, update both the config **and**
> the matching anchor.

---

## Contact form (Web3Forms)

The v1 homepage form emails inquiries via **[Web3Forms](https://web3forms.com)** — no backend.

1. Get a free **Access Key** at [web3forms.com](https://web3forms.com) for your inbox.
2. Paste it into [`assets/scripts/config.js`](assets/scripts/config.js):

   ```js
   forms: { web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY" },
   ```

The key is safe in client-side code (it only allows sending **to** your verified inbox). Submits
via `fetch()` with a honeypot; falls back to `mailto:` if the call fails or no key is set.

---

## How to manage applications

No coding needed.

**Where they are.** Applications, CVs and photos are stored in Netlify Blobs, inside the `inteople`
project on Netlify. They are private. Email is only a notification: if it fails, the application is
still saved.

**View and download.**

1. Open <https://inteople.com/api/admin/export>.
2. Type any username and the admin password (`ADMIN_PASSWORD`).
3. A spreadsheet file (CSV) downloads. Open it in Excel or Google Sheets. One row is one applicant.
4. Click `cvLink`, `photoLink` or `posterPhotoLink` to download a file. These links work for one
   hour. If they stop working, download the spreadsheet again.

**Keep a backup.** There is no automatic backup. Once a week, download the spreadsheet and the files
and save them somewhere private. Do not share the spreadsheet publicly; it holds personal data.

**Day-to-day review in Google Drive.** Each new application is also copied to the Drive folder
"Internship 2027 Applications" and its sheet, in the <inteople@gmail.com> account. If a copy fails,
the notification email says so; open <https://inteople.com/api/admin/sync-drive> to send it again.
Setup: [`docs/DRIVE_SYNC.md`](docs/DRIVE_SYNC.md).

**Look in Netlify (rarely needed).** Open <https://app.netlify.com/projects/inteople>, then
**Data & Storage → Blobs → `careers-2027`**. `application/` holds the form answers; `cv/`, `photo/`
and `poster/` hold the files, named by reference ID.

**Pause or resume applications (seats filled).** One line, no Netlify login:

1. On GitHub, open `careers/config.js` and click the pencil icon.
2. Change `applicationsOpen: true` to `false` to pause, or back to `true` to resume.
3. Commit the change to `master`. The site updates in a few minutes.

While paused, the form is replaced by `pauseMessage` (the line below it) and no new application is
accepted.

**Final close date.** Applications close by themselves after the `deadline:` date in the same file
(31 January 2027), even if `applicationsOpen` is `true`. To change it, keep the format
`2027-01-31T23:59:59+06:00`.

---

## Careers and applications

`/careers/` lists open roles, `/careers/internship-2027/` holds the form, and `/intern` is the short
link (301, keeps UTM tags). Netlify Functions in `netlify/functions/` save applications and CVs to a
private Netlify Blobs store and send email through Resend.

**Environment variables** (Netlify → Site configuration → Environment variables; see
[`.env.example`](.env.example)). Redeploy after changing them.

| Variable               | Purpose                                                        |
| ---------------------- | -------------------------------------------------------------- |
| `RESEND_API_KEY`       | Sends both emails. Restrict it to `mail.inteople.com`.         |
| `CAREERS_FROM_EMAIL`   | From address. Default `careers@mail.inteople.com`.             |
| `CAREERS_ADMIN_EMAILS` | Notification inboxes, comma-separated. Default: hello@ only.   |
| `ADMIN_PASSWORD`       | Protects export and CV downloads. 12+ characters, or disabled. |
| `TURNSTILE_SITE_KEY`   | Cloudflare Turnstile widget. Optional, set both or neither.    |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile verification.                             |
| `QUIZ_ANSWER_KEY`      | Scores the screening test. Secret, never commit it.            |
| `GOOGLE_SYNC_URL`      | Apps Script web app URL. Production only.                      |
| `GOOGLE_SYNC_SECRET`   | Same value as `CAREERS_SECRET` in the script. Production only. |

**Screening test:** questions are in `netlify/lib/quiz.mjs`. `QUIZ_ANSWER_KEY` holds one digit (the
correct option, counted from 0) per question in file order: 40 digits. Add new question sets at the
end and never reorder or delete a set, because older applications are scored with it. With only the
first 35 digits, everything except Client Success & Operations is scored. Scores appear in the
notification email and the CSV, never to the applicant.

**Roles:** the list and the per-role rules are in `careers/config.js`; the cards and dropdowns are in
`careers/internship-2027/index.html`.

Viewing, exporting, pausing and the final date are covered in _How to manage applications_ above.

**Delete an application** (privacy requests, or to let someone re-apply): in Netlify → Blobs →
`careers-2027`, delete the `application/…` entry and the `cv/`, `photo/` and `poster/` entries for that reference.
Also delete its row in the Google Sheet and its folder in Drive (then empty the Drive bin). The
12-month retention limit applies to the Drive copy too.

**Email limit:** the Resend account is shared with another of our apps, so both use the same
quota. Resend's free plan sends 100 emails a day, about 50 applications. A failed email
never loses an application; the CSV shows which emails went out.

**Share images** (in `careers/internship-2027/`): `og-card.png` (1200×630) is the link preview on
LinkedIn and Facebook; `og-poster.png` (1080×1350) is the full poster to upload with a post.

**Run locally:** `npm install`, then `netlify dev`.

---

## Local preview

```bash
python3 -m http.server 8000   # from the repo root, then open http://localhost:8000
```

Serve from the **repo root** — absolute `/assets/...` paths only resolve correctly from there.
Netlify's rewrites (pretty `/vc/` URLs, `/edu/`) don't run under `http.server`, so test those on a
Netlify deploy/preview. Check: `/`, `/company/about/`, `/preview/`, `/sites/edu/index.html`,
`/vc/alisohel.html`.

---

## Assets & QR tooling

Prefer `.webp` for photos, and keep `width`/`height` on `<img>` (plus `loading="lazy"` below the fold):

```bash
cwebp -q 72 assets/images/products/source.jpg -o assets/images/products/source.webp
```

Regenerate virtual-card QR codes (logo-centred, print-ready) into `assets/images/qr/`:

```bash
python3 scripts/generate-qr.py all          # every card in vc/*.html
python3 scripts/generate-qr.py alisohel     # one card by slug
# requires: python3 -m pip install "qrcode[pil]"
```

---

## Deploy & staging

Push to the default branch → Netlify publishes automatically (`publish = "."`, no build command).
`netlify.toml` configures long-cache headers for `/assets/*`, security headers, pretty `/vc/` URLs,
the `/edu/` rewrite, and the (inert) subdomain rewrites.

**Staging:** `preview/` holds the next homepage with `noindex`. It's live at `/preview/` for review
but excluded from search and the sitemap until it's promoted to root (see _Versioning_ above).

---

## Docs

Planning and architecture references live in [`docs/`](docs/):

- [`docs/AUDIT.md`](docs/AUDIT.md) — architecture / product / UX review.
- [`docs/FOUNDATION.md`](docs/FOUNDATION.md) — the v2 rebuild blueprint and design-system rationale.
- [`docs/PAGES.md`](docs/PAGES.md) — per-page specs (purpose, audience, sections, CTA, SEO intent).
