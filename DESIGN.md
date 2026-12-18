# Design system

Durable visual decisions for emanuelebartolesi.com. Tokens live in
[`src/styles/global.css`](src/styles/global.css); this file explains the intent
behind them so future work extends the system instead of re-inventing it.

## Voice

Editorial, technical, confident. The site belongs to an engineer who ships
products, so the page should read like a well-set publication rather than a
SaaS template. Large display type, generous rules, real content over ornament.

## Type

| Role | Face | Notes |
| --- | --- | --- |
| Display | Outfit (500/600/700) | Headings, product names, buttons. Geometric, high-contrast at large sizes. |
| Body | IBM Plex Sans (400/500/600) | Humanist, engineered character; replaced Plus Jakarta Sans, which reads as a default. |
| Data | JetBrains Mono (400/500) | Only for measurement, dates, and credential strips — never as decoration for "technical". |

Body measure stays at 52–68ch. Display tracking bottoms out at `-0.04em`.

## Color

One site accent (teal) plus a per-product hue. Two rules matter:

- **Fill and text are different shades.** `--accent` fills; `--accent-text` is
  the deeper shade used whenever the accent carries text. Teal-500 on white is
  2.49:1 and fails AA, so it may never be a text color.
- **Filled buttons declare their own ink.** `--on-accent` for the site accent,
  `--p-solid` / `--p-on` per product. In light themes the fill darkens and the
  ink is white; in dark themes the fill lightens and the ink goes near-black.

### Product hues

Each product owns a hue, applied by putting `data-product="<slug>"` on any
ancestor. Descendants then read `--p` (graphics), `--p-ink` (text), `--p-tint`
(surfaces), `--p-edge` (borders), and the `--p-solid` / `--p-on` button pair.

| Product | Light `--p` | Dark `--p` |
| --- | --- | --- |
| Brainy | `#7c5cff` violet | `#a78bfa` |
| MoneyBrain | `#10b981` emerald | `#34d399` |
| LearnStack | `#f59e0b` amber | `#fbbf24` |
| Needly | `#3b82f6` blue | `#60a5fa` |

## Site shell and navigation

The shared page shell lives in [`src/layouts/BaseLayout.astro`](src/layouts/BaseLayout.astro):
it owns the document frame, header, and footer while route layouts supply their
own head metadata and main content. The header and footer use `.site-container`,
with a 72rem maximum width and a responsive gutter set by `--site-content-width`
and `--site-gutter` in `src/styles/global.css`.

[`src/data/navigation.ts`](src/data/navigation.ts) is the source of truth for
the five top-level sections, their page links, active-route matching, the
mentoring CTA, and social links. Keep desktop navigation, section sub-navigation,
the mobile dialog, and footer links derived from this data. Every public page
must remain reachable through a section or footer utility link. The mobile menu
uses the native dialog for modal focus, Escape handling, and backdrop dismissal.

The shared [`PageHeader`](src/components/PageHeader.astro) owns page-title
hierarchy, optional breadcrumb wayfinding, descriptions, actions, and supporting
media. Use its `portrait` prop on Home, Speaking, Mentoring and About inside a full-width
main. Portrait IDs come from `SITE_PHOTOS` in `src/data/press-kit.ts`: `PHOTOS`
also have press-kit downloads, while `MOMENTS` are web-only previews.
The image bleeds to the outer edge while the text aligns to `.site-container`.
On narrow screens the image sits above the introduction. Use `.page-columns`
for a primary column with a supporting facts or booking rail, in reading order.
Breadcrumbs are navigation, not
eyebrows; do not add decorative kicker text above the title.

[`CommandPalette`](src/components/CommandPalette.astro) is part of the shared
shell. Keep its page destinations aligned with `PRIMARY_NAV`, provide its
keyboard shortcut and mobile-menu entry point, and retain native dialog focus,
Escape, and backdrop behavior. Its actions include theme cycling, a working
surprise destination, and copying the canonical short press-kit bio.

## Elevation and shape

Cards use a 1px border at rest and earn a shadow only on hover — never both at
rest. Card radius is `--radius-card` (12px); pills are for small controls only.

## Motion

One authored entrance: `[data-reveal]` elements rise, fade, and un-blur as they
enter the viewport, staggered via `--reveal-delay`. It is opt-in before first
paint (`data-reveal-ready` on `<html>`), so content stays visible without JS and
is skipped entirely under `prefers-reduced-motion`.

### Jetpack bot

`JetpackBot.astro` (mounted from the footer, so it is on every page) renders
two 16×16 pixel robots as crisp SVG rects. The original flies on an arced
path to a visible heading, image, or card, lands, and hops again. Its violet
companion uses the same targeting mechanics but hovers above its destinations.
The original visor uses `--accent`; the companion has blue jetpack plating.
They occasionally exchange short laser bolts, aimed outside a safety radius;
swept collision checks remove any bolt that a moving robot could intercept.
Movement and the duel share one animation loop in `src/scripts/jetpack-bots.ts`.
The robots sit at `z-index: 40`, below the sticky header, with non-interactive
lasers behind them. Click either for a speech bubble; double-click parks that
robot for the session. A keyboard-accessible Park/Resume robots button controls
both. Motion pauses in hidden tabs, and both robots and lasers are hidden under
`prefers-reduced-motion` and in print.

## Browser surfaces

Selection, caret, scrollbars, focus rings, underline offset, and tabular
numerals are all themed from the palette rather than left at browser defaults.

## Standing bans

Carried from the Impeccable craft floor; these stay out of the codebase:

- Eyebrows or kickers above a heading.
- Section numbers (01 / 02 / №1) unless the sequence carries information.
- Gradient text; emphasis comes from weight and size.
- Colored side borders thicker than 1px on cards, callouts, or list items.
- Emoji or unicode glyphs standing in for an icon system.
- Monospace used as costume rather than for data.
