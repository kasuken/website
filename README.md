
# 🚀 Emanuele Bartolesi's Website

![Emanuele Bartolesi — build useful things, share what you learn](docs/readme-banner.svg)

[![Built with Astro](https://img.shields.io/badge/Built%20with-Astro-FF5D01?style=flat-square&logo=astro&logoColor=white)](https://astro.build/)
[![Lighthouse Performance](https://img.shields.io/badge/Lighthouse-100%2F100-success?style=flat-square&logo=lighthouse)](https://web.dev/measure/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Deployment](https://img.shields.io/badge/Deployed%20on-AWS%20Amplify-FF9900?style=flat-square&logo=aws-amplify&logoColor=white)](https://aws.amazon.com/amplify/)

A fast, modern, SEO-optimized personal site — home to a product catalogue, a public revenue journey, writing, speaking, and mentoring. Built with Astro, a token-driven design system, and a measured accessibility floor.

## 📸 Screenshots

### Homepage

| Light | Dark |
| --- | --- |
| ![Homepage in light theme](docs/screenshots/home-light.png) | ![Homepage in dark theme](docs/screenshots/home-dark.png) |

### Products

![The products page, showing the Brainy product section](docs/screenshots/products.png)

### Real-time dashboard

![The activities dashboard with GitHub stats and contribution calendar](docs/screenshots/activities.png)

## ✨ Key Features

### 🧩 **SaaS Product Showcase**
- **Shared catalogue** — availability, stack, screenshots and public links come from `src/data/products.ts`
- **Per-product theming** — set `data-product="<slug>"` on any ancestor and descendants inherit that product's colour tokens
- **Authored product marks** — geometric SVG built on one 48×48 grid, no stock icons
- **Product galleries** — real interface and landing-page screenshots with a click-to-expand viewer
- **Direct product navigation** — homepage promotions and a product-page jump rail land on stable product anchors
- **Structured data** — `SoftwareApplication` JSON-LD per product

### 🎨 **Design System**
- **Token-driven theming** — every colour, type step and radius is a CSS custom property
- **Light, dark & synthwave themes** — system preference detection, a persistent manual override and no flash on load
- **Measured contrast** — key pages pass WCAG AA in the light and dark themes, verified with an automated audit
- **Drawn icon system** — [Lucide](https://lucide.dev) glyphs inlined at build time on one 24×24 grid; no emoji as icons
- **One authored entrance** — scroll reveal that is opt-in before first paint and skipped under `prefers-reduced-motion`
- See **[DESIGN.md](DESIGN.md)** for the tokens, the rules behind them, and the standing bans

### 🎯 **Performance & SEO**
- **SEO optimized** — canonical URLs, OpenGraph, structured data, sitemap and RSS feed
- **Accessibility** — semantic HTML, ARIA labels, visible focus rings, themed browser surfaces
- **Progressive enhancement** — content renders without JavaScript; motion and reveals layer on top

### 📚 **Content**
- **Dynamic blog** — automatic synchronization with Dev.to articles
- **Books showcase** — published and upcoming titles with purchase links
- **Portfolio projects** — open-source work and tools
- **Course catalog** — training programs and workshops
- **Resources** — GitHub Copilot, Claude, Antigravity, and Codex guides with searchable tables, task guidance, plan comparisons, and dated official sources
- **.NET Conf 2026** — under `/events/dotnetconf2026`, find 43 searchable session summaries, topic filters, dedicated reading pages, transcripts, and optimized screenshots. Conference pages render on request so Amplify serves clean URLs without separate rewrite rules. Old page URLs redirect; public screenshot and download URLs under `/dotnetconf2026/archive` are unchanged. Reimport an updated source archive with `npm run import-dotnetconf -- "C:\path\to\dotnetconf2026"`. Imported content lives in `src/data/dotnetconf2026`. Builds do not need access to the original local folder. Notes are labeled AI-generated; missing source screenshots are explicitly marked rather than linked to nonexistent files.
  Run `node --test scripts/test-conference-library.mjs` against a dev server on port 4327, or set `CONFERENCE_URL` to the deployment URL to check how the host serves the routes. The checks cover navigation from Resources, redirects, filtering, deep links, public assets, no-JavaScript access, and responsive rendering.
- **Microsoft Ignite 2026** — `/events/ignite2026` includes all 1,381 supplied catalog entries, including all 834 recorded sessions with AI-generated summaries and transcripts. The other 547 entries (labs, live and in-person sessions) were never recorded and are labeled "Not recorded". Search titles, session codes, speakers, descriptions, and notes; combine original topics, session formats, available resources, levels, audiences, and duration filters. Results are server-filtered and paginated (24 per page), including without JavaScript. Filter and session URLs are shareable; all session pages are enumerated in the sitemap, and the library has its own social preview. Missing resources are explicitly labeled. Recording and PPTX links point to the original Microsoft endpoints; MP4 and PPTX files are not hosted. A local deck without an original public URL is marked unavailable, not presented as a working download.
  Reimport with `npm run import-ignite -- "D:\_IGNITE2026_"` on a machine with PowerShell 7 (`pwsh`). The importer reads `sessions.csv`, the `Sessions` folders, and `Get-EventSession\Ignite2026-Sessions.cache`; an optional second argument can supply a JSON export of the selected cache fields instead. Missing speakers, topics, audiences, and durations fall back to the cache. `scripts/ignite-supplements/<CODE>.summary.md` and `<CODE>.transcript.txt` fill recorded sessions whose Microsoft caption files were empty; these transcripts were produced locally with whisper.cpp and are flagged on the session page. It preserves all supplied screenshots as 1280px WebP files and reuses existing conversions on subsequent runs. Imported content lives in `src/data/ignite2026/index.json`, with public summaries, transcripts, and screenshots under `public/ignite2026/archive`. Deployment needs no access to the source folder or PowerShell. Static archive assets and Amplify's copied output are excluded from development file watching to avoid exhausting file handles; refresh the browser after replacing media. Catalog and page-code changes remain watched. Run `node --test scripts/test-ignite-library.mjs` against the same dev server on port 4327, or set `CONFERENCE_URL`. To refresh the share image after editing `public/ignite2026/social.svg`, run `node scripts/render-ignite-social.mjs` (uses the same Google Fonts as the website).
- **Microsoft Build 2026** — `/events/build2026` includes sessions with recordings, notes, transcripts, screenshots, or slide downloads, with searchable notes, speaker and topic filters, and resource and duration filters. Schedule-only entries remain in the imported data but are excluded from the library, session routes, and sitemap. Results and reading pages render on request; filtered URLs are shareable and work without JavaScript. The original videos and slide decks are not hosted; verified Microsoft slide links are maintained in `src/data/build2026/slides.json` independently of the importer. Reimport the catalog with `npm run import-build2026 -- "E:\_BUILD2026_"`; the generated data and optimized assets are stored in the repository, so deployment does not require the source archive. Run `node --test scripts/test-build-library.mjs` against a dev server on port 4327, or set `CONFERENCE_URL`. After editing the social preview SVG, regenerate it with `node scripts/render-build-social.mjs`.
- **Speaking engagements** — live Sessionize integration for upcoming and past talks
- **Recent learnings** — `/learnings` shows the four newest learning badges as notes (recognition badges such as talks and hackathons are skipped), followed by every public Credly badge in Credly's "Most Recent" order (exact issue time, then name), each with its type, level and a short description. Search and filter badges by issuer, type and level; filtered URLs are shareable, and without JavaScript every badge is listed. Optional longer notes, short badge descriptions and types for badges Credly leaves uncategorized live in `src/data/learnings.ts`, keyed by badge ID; badges without a note fall back to their short description, and new badges to the first sentence of the issuer's description. Refresh the badge snapshot with `npm run import-credly`, or let the weekly "Refresh Credly badges" workflow do it (Saturdays at 06:00 UTC, or run it manually from the Actions tab); it commits to `main` only when a badge or image changed. It writes `src/data/credly-badges.json` and stores 320px WebP badge images in `public/img/badges`, so pages make no requests to Credly.
- **The Million Journey** — a public revenue tracker toward $1,000,000
- **Real-time dashboard** — live GitHub statistics, contribution calendar and RescueTime productivity metrics

### 📈 **Analytics**
- **[Microsoft Clarity](https://clarity.microsoft.com/)** — heatmaps and session replay, loaded in production builds only so local development never lands in the recordings

## 🏗️ Architecture & Tech Stack

### **Frontend**
- **[Astro](https://astro.build/)** — static site generator with islands architecture
- **[TypeScript](https://www.typescriptlang.org/)** — type safety across the codebase
- **[Tailwind CSS v4](https://tailwindcss.com/)** — utility layer on top of the CSS custom-property token system
- **[MDX](https://mdxjs.com/)** — configured and available for rich content

### **Typography**
| Role | Face |
| --- | --- |
| Display | Outfit |
| Body | IBM Plex Sans |
| Data & measurement | JetBrains Mono |

### **Integrations & APIs**
- **[Dev.to API](https://developers.forem.com/api)** — blog post synchronization
- **[Sessionize API](https://sessionize.com/)** — speaking engagements
- **[GitHub API](https://docs.github.com/en/rest)** — repository statistics and language breakdown
- **[RescueTime API](https://www.rescuetime.com/)** — productivity tracking
- **[Microsoft Clarity](https://clarity.microsoft.com/)** — behavioural analytics

### **Deployment**
- **[AWS Amplify](https://aws.amazon.com/amplify/)** — serverless deployment with CI/CD
- **Server-side rendering** in production via the Astro Amplify adapter; static output locally
- **Edge distribution** — global CDN

## 📁 Project Structure

```
📦 website/
├── 🤖 .agents/skills/impeccable/  # Vendored design skill (see "Design workflow")
│
├── 🎨 public/
│   ├── 🖼️  img/                    # Images and graphics
│   └── 🧩 products/                # Product screenshot galleries
│
├── 📸 docs/screenshots/           # README screenshots
│
├── 📂 src/
│   ├── 🧩 components/             # Reusable UI components
│   │   ├── BaseHead.astro         # SEO, meta tags, theme bootstrap, analytics
│   │   ├── Header.astro           # Navigation
│   │   ├── Footer.astro           # Site footer
│   │   ├── Icon.astro             # Lucide-backed icon system
│   │   ├── ProductMark.astro      # Geometric mark per SaaS product
│   │   ├── ProductShowcase.astro  # Homepage product ledger
│   │   ├── ThemeToggle.astro      # Light/dark/synthwave toggle
│   │   ├── GitHubStats.astro      # Live GitHub statistics
│   │   ├── GitHubActivityCalendar.astro
│   │   ├── RescueTimeProductivity.astro
│   │   └── TheMillionJourney.astro
│   │
│   ├── 📊 data/                   # Content data and configuration
│   │   ├── products.ts            # Product catalogue and galleries
│   │   ├── books.ts               # Books and publications
│   │   ├── courses.ts             # Training courses
│   │   ├── projects.ts            # Portfolio projects
│   │   └── uses.ts                # Tools and hardware
│   │
│   ├── 🎯 layouts/                # Page layouts
│   ├── 📚 lib/                    # API loaders (Dev.to, RescueTime)
│   │
│   ├── 📄 pages/                  # Routes
│   │   ├── index.astro            # Homepage
│   │   ├── products.astro         # SaaS products
│   │   ├── blog/                  # Blog index and posts
│   │   ├── portfolio.astro        # Open-source projects
│   │   ├── speaking.astro         # Talks (Sessionize)
│   │   ├── activities.astro       # Real-time dashboard
│   │   ├── millionjourney.astro   # Public revenue tracker
│   │   ├── books.astro, courses.astro, uses.astro
│   │   ├── about.astro, mentor.astro, live.astro, newsletter.astro
│   │   └── rss.xml.js             # RSS feed
│   │
│   ├── 🎨 styles/global.css       # Design tokens and base styles
│   └── ⚙️  consts.ts               # Site configuration
│
├── 📋 scripts/refresh-blog.mjs    # Blog content refresh
├── 🎨 DESIGN.md                   # Design system documentation
├── ⚙️  astro.config.mjs
├── 📦 package.json
└── 📖 README.md
```

## 🚀 Quick Start

### Prerequisites
- **Node.js v22 or higher** (enforced via `engines` in `package.json`)
- **npm**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/kasuken/website.git
   cd website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   All keys are **optional** — the site builds and runs without them, falling back to placeholder content for the integrations that are missing:
   ```env
   # Dev.to integration — blog posts
   DEVTO_API_KEY=your_devto_api_key

   # RescueTime integration — productivity metrics
   RESCUETIME_API_KEY=your_rescuetime_api_key

   # GitHub API — raises the rate limit for repository statistics
   GITHUB_TOKEN=your_github_token
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser** and visit `http://localhost:4321`

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run astro` | Run Astro CLI commands |
| `npm run refresh-blog` | Sync blog posts from Dev.to |

## 🌟 Key Pages

### 🏠 **Homepage** (`/`)
Photo introduction, featured resources, latest article and speaking links, a compact product ledger, recent writing, newsletter and exploration links.

### 🧩 **Products** (`/products`)
Screenshot-led catalogue with jump navigation, status, stack and product links. Expand each entry for features and additional screenshots, or compare the products in the table.

### 📝 **Blog** (`/blog`)
Articles synchronized from Dev.to, with reading time, reactions and an RSS feed.

### **Resources** (`/resources`)
Developer reference guides for [GitHub Copilot](src/pages/resources/github-copilot.astro), [Claude](src/pages/resources/claude.astro), [Antigravity](src/pages/resources/antigravity.astro), and [Codex](src/pages/resources/codex.astro) under `/resources`. Available from **More → Resources**, the mobile menu, and the footer. The guides use HTML tables for model comparisons, task choices, and plans.

Update the guide's rates, model notes, plan allowances, task matrix, and review date in [`src/data/copilot.ts`](src/data/copilot.ts). See [the maintenance notes](docs/copilot-guide-maintenance.md) for the source review process.

Claude content lives in [`src/data/claude.ts`](src/data/claude.ts), with [research and maintenance notes](docs/claude-guide-research.md). The Claude guide separates direct API rates, cache fees, Batch/Fast pricing, and app subscriptions, including the separate API-credit benefits on eligible plans.

Antigravity content lives in [`src/data/antigravity.ts`](src/data/antigravity.ts), with [research and maintenance notes](docs/antigravity-guide-research.md). Its dedicated Gemini 4 Argon section separates Developer API rates from Antigravity plan quotas and credit overages. Review the model removal and future-price dates when updating the guide.

Codex content lives in [`src/data/codex.ts`](src/data/codex.ts), with [research and maintenance notes](docs/codex-guide-research.md). It keeps subscription allowances, purchased-credit rates, and API token prices separate. Independent searchable credit and API tables include model/scope, speed or processing mode, and sorting controls. The guide also covers effort choices, workspace rollout, local/cloud workflows, and CLI controls.

### 💼 **Portfolio** (`/portfolio`)
Open-source projects and tools, with links to live demos and repositories.

### 🎤 **Speaking** (`/speaking`)
Live Sessionize integration: upcoming events, past events, extracted topics, and the session catalog.
Each talk links to `/invite` with an editable title. The form accepts `kind`, `talk` and `workshop` query parameters and shares `CONTACT_FORM_ENDPOINT` with `/contact`. Leave the endpoint empty to show direct contact links instead.

`/press-kit` includes three bios, event photos in four aspect ratios and illustrated avatars. The downloadable files and optimized previews live in `public/img/press-kit`; builds need no access to the original photos. `PHOTOS` in `src/data/press-kit.ts` lists the downloadable photos, and `MOMENTS` lists web-only photos used on About, Mentoring and the `/photos` wall. Run `node --test scripts/test-speaker-pages.mjs` against a dev server on port 4321 (or set `SPEAKER_URL`) to exercise the organizer flow with mocked form submissions.

### 📊 **Activities** (`/activities`)
Real-time dashboard — GitHub statistics, a contribution calendar, and RescueTime productivity metrics.

### 💸 **The Million Journey** (`/millionjourney`)
A public tracker toward $1,000,000 in revenue. Each square represents $1,000, coloured by income stream, with a milestone timeline and a category breakdown.

### 📚 **Books** (`/books`) · 🎓 **Courses** (`/courses`) · 🛠 **Uses** (`/uses`)
Published and upcoming books with purchase links, the training catalog, and the hardware and software behind the work.

### 👨‍🏫 **Mentoring** (`/mentor`)
Mentoring approach, areas of expertise, and booking information.

### Site navigation and publishing

- The command palette loads article titles, descriptions and tags from `/search.json` on the first query. `/blog?tag=github` is a shareable topic filter. `src/lib/articles.ts` excludes loader metadata and holds the retired tutorial list; keep the original article slugs when adding to `/archive`.
- `/rss.xml` serves XML to feed readers and shows subscription instructions for browser document navigations. `/rss.xml?raw=1` always returns XML.
- For slides, add a lowercase alias and a fixed, site-relative destination in `src/pages/go/[slug].astro`. Keep old aliases reserved; never recycle a shared slug or accept a destination from a request. Check `Location` and status without following redirects, including an unknown slug, on both the local and deployed hosts. For product promotions use `/products#<slug>`; `/products/<slug>` remains the detailed page.
- Add a dated entry to `src/data/site-history.ts` for significant editorial changes. The first entry supplies the site-wide revision date. Do not advance it for routine builds or deployments.
- Review guestbook submissions privately in the existing Formspree inbox. Reject spam, contact details and private information. Copy only an approved public nickname and note into `src/data/guestbook.ts`; remove the entry to unpublish it. No inbox data is fetched by the site. Clearing `CONTACT_FORM_ENDPOINT` disables all three forms.
- The footer sound and cursor settings are off by default. Sound is limited to theme and search controls, plus a short preview on enabling. The accent cursor only changes empty desktop space, not text, links or form controls.
- Run `node --test scripts/test-site-pages.mjs` against a dev server on port 4321 (or set `SITE_URL`) to exercise discovery, guestbook moderation, preferences and the hunt. Form submissions are intercepted in the browser.

## 🎨 Design Workflow

The design system is documented in **[DESIGN.md](DESIGN.md)** — tokens, the reasoning behind them, and the patterns that stay out of the codebase.

This repository vendors the [impeccable](https://github.com/pbakaus/impeccable) design skill under `.agents/skills/impeccable/`, so the design rules travel with the code. To restore the agent symlinks on a fresh clone:

```bash
npx skills install
```

## 🔧 Customization Guide

### **Design tokens**

Tokens live in `src/styles/global.css`. Two rules matter most:

```css
:root {
  --accent: var(--color-accent-500);   /* fills: buttons, marks, bars */
  --accent-text: var(--color-accent-700); /* accent as TEXT — the deeper shade */
  --on-accent: #0b0f19;                /* ink that sits on an accent fill */
}
```

- **Fill and text are different shades.** Teal-500 on white is 2.49:1 and fails AA, so it may never be a text colour — use `--accent-text`.
- **Filled controls declare their own ink.** Use `--on-accent` (or `--p-on` for a product) rather than `white`, which flips legibility between themes.

### **Product theming**

Each product owns a hue. Put `data-product="<slug>"` on any ancestor and descendants inherit `--p` (graphics), `--p-ink` (text), `--p-tint` (surfaces), `--p-edge` (borders) and the `--p-solid` / `--p-on` button pair:

```astro
<article data-product="brainy">
  <h3 class="text-[var(--p-ink)]">Brainy</h3>
</article>
```

### **Icons**

Icons come from Lucide, inlined at build time. To add one, import its raw SVG in `src/components/Icon.astro` and register it in `GLYPHS`:

```astro
import rocket from 'lucide-static/icons/rocket.svg?raw';
// then add `rocket,` to the GLYPHS map
<Icon name="rocket" class="w-5 h-5" />
```

### **Adding a product**

```typescript
// src/data/products.ts
{
  slug: 'needly',
  name: 'Needly',
  tagline: 'The action inbox for GitHub.',
  summary: '...',
  problem: '...',
  status: 'In development',   // or 'Live' / 'Coming soon'
  site: 'https://needly.today', // omit until the public site is available
  repo: 'https://github.com/kasuken/Needly', // omit for private repositories
  features: ['...'],
  stack: ['.NET 10', 'Blazor Web App'],
  bestFor: '...',
  screenshots: [              // optional
    {
      src: '/products/needly/landing.webp',
      alt: 'Needly landing page showing an example GitHub action inbox',
      w: 1440,
      h: 900,
    },
  ],
}
```

Then add the matching hue in `global.css` (`[data-product="needly"]`), a mark in `ProductMark.astro`, and any gallery images under `public/products/<slug>/`.

### **Adding a book or project**

```typescript
// src/data/books.ts
{
  id: 'your-book-id',
  title: 'Your Book Title',
  description: 'Brief description',
  publisher: 'Publisher Name',
  category: 'programming',   // or 'cloud', 'career', ...
  status: 'published',       // or 'writing', 'planning'
  purchaseLinks: { amazon: 'https://...', packt: 'https://...' },
}
```

```typescript
// src/data/projects.ts
{
  id: 'project-id',
  title: 'Project Name',
  description: 'Project description',
  category: 'web-app',       // or 'library', 'tool', ...
  technologies: ['React', 'TypeScript'],
  githubUrl: 'https://github.com/...',
  liveUrl: 'https://demo.example.com',
}
```

## 🚀 Deployment

### **AWS Amplify (current)**

1. **Connect the repository** to AWS Amplify
2. **Set environment variables** in the Amplify console
3. **Deploy automatically** on every push to `main`

The site uses the Astro AWS Amplify adapter for server-side rendering in production, and builds static output locally.

### **Other platforms**

Also deployable to Netlify, Vercel, Cloudflare Pages or any Node host — swap the adapter in `astro.config.mjs`.

## 🧪 Quality Checks

- **Contrast audit** — key pages are checked against WCAG AA in both light and dark themes
- **Responsive verification** — desktop and mobile breakpoints, checked for horizontal overflow
- **Design detector** — the impeccable skill's mechanical scan over changed UI files
- **TypeScript compilation** — type safety validation
- **Lighthouse audits** — performance, SEO and accessibility

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

*Built with ❤️ and lots of 🍵 by [Emanuele Bartolesi](https://github.com/kasuken)*
