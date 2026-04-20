# CineAnalytics AI — Design System

## Visual Direction

**Premium Dark Cinematic Analytics** — Bollywood box office intelligence platform with dark, film-inspired aesthetic. Color-coding signals revenue metrics: saffron for India nett, cobalt blue for overseas USD, verdicts via saturation gradients (emerald blockbuster → burgundy disaster). Every surface intentionally layered; every interaction responsive to data urgency.

## Typography

| Tier | Family | Size | Weight | Use Case |
|------|--------|------|--------|----------|
| Display | Lora Serif | 24–32px | Bold (700) | Page titles, metric headers |
| Subtitle | Lora Serif | 18px | Semibold (600) | Section headers, card titles |
| Body | General Sans | 14px | Regular (400) | Body text, descriptions, UI labels |
| Mono | JetBrains Mono | 12px | Regular (400) | Code, values, timestamps |

## Color Palette

| Token | OKLCH | Purpose |
|-------|-------|---------|
| `--background` | 0.10 0 0 | Cinema-black backdrop (L=10%) |
| `--card` | 0.165 0 0 | Elevated surfaces, cards (L=16.5%) |
| `--foreground` | 0.92 0.01 0 | Primary text, off-white |
| `--primary` (India Nett) | 0.63 0.21 54 | Saffron-orange, India metrics |
| `--secondary` (Overseas USD) | 0.55 0.18 250 | Cobalt blue, overseas collections |
| `--muted` | 0.28 0.02 0 | Secondary surfaces, borders |
| `--destructive` | 0.48 0.22 22 | Burgundy, error/disaster states |

## Verdict Badge Colors

| Verdict | OKLCH | Semantic |
|---------|-------|----------|
| BLOCKBUSTER | 0.72 0.24 153 | Emerald green — success, exceptional |
| HIT | 0.60 0.14 200 | Teal — strong performance |
| AVERAGE | 0.70 0.18 70 | Gold — neutral, expected |
| BELOW_AVERAGE | 0.63 0.21 54 | Saffron-orange — caution, underperformance |
| FLOP | 0.48 0.22 22 | Coral-red — weak performance |
| DISASTER | 0.35 0.15 15 | Deep burgundy — severe underperformance |

## Structural Zones

| Zone | Surface | Treatment | Purpose |
|------|---------|-----------|---------|
| Header | 0.165 0 0 (card) | Thin top border (0.22 0 0), semi-transparent glassmorphism | Navigation, branding, sticky top context |
| Main Content | 0.10 0 0 (background) | Flat, spacious | Dashboard grids, charts, lists |
| Cards | 0.165 0 0 (card) | `border border-border`, `shadow-elevated` | Movie records, metrics, comparisons |
| Sidebar | 0.14 0 0 (custom) | Left edge accent bar, border-r | Navigation tree, filters, facets |
| Footer | 0.145 0 0 (slightly darker) | `border-t border-border`, centered | Attribution, links, sparse metadata |

## Spacing & Rhythm

- **Base unit:** 0.25rem (4px)
- **Gap scales:** xs=2 (8px), sm=3 (12px), md=4 (16px), lg=6 (24px), xl=8 (32px)
- **Card padding:** 24px (lg) external, 16px (md) internal sections
- **Grid:** Responsive 2-column (sm), 3-column (md), 4-column (lg), 6-column (xl)

## Component Patterns

| Component | Style | Notes |
|-----------|-------|-------|
| Button Primary | Saffron bg (`--primary`), dark text | India actions (add, verify local data) |
| Button Secondary | Cobalt bg (`--secondary`), light text | Overseas actions (compare, export) |
| Button Ghost | Transparent, muted-foreground text | Cancel, reset, secondary actions |
| Input/Select | Dark bg (0.22 0 0), light border | Focus ring saffron (0.63 0.21 54) |
| Badge (Verdict) | Semantic color from verdict map | Rendered inline on movie cards |
| Table | Striped rows (0.165 vs 0.145), serif headers | Languages, daily collections |
| Chart | India=saffron (#A16207), Overseas=cobalt (#0369A1) | Recharts integration with CSS variables |

## Elevation & Depth

- **Layer 0 (Background):** 0.10 0 0 — cinema black, no interaction
- **Layer 1 (Surfaces):** 0.165 0 0 — cards, containers, `shadow-elevated`
- **Layer 2 (Overlays):** 0.22 0 0 — popovers, modals, highest z-index
- **Hover State:** Add `shadow-card-hover`, brightened foreground

## Motion & Interaction

- **Default Transition:** `transition-smooth` = `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)` — general UI interactions
- **Cinematic Transition:** `transition-cinematic` = `all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)` — premium overshoot easing for hover states, scale-up hero elements
- **Clash Mode Animations:**
  - **Fade-in entrance:** `.animate-clash-fade-in` (600ms ease-out) — panels fade in on load
  - **Scale entrance:** `.animate-clash-scale-entrance` (500ms cubic easing) — panels scale from 0.95 to 1 with entrance
  - **Delta metrics appear:** `.animate-clash-delta-appear` (800ms) — green/red winner/loser badges slide up and fade in
  - **Chart draw-on-load:** `.animate-chart-draw-on-load` (1200ms) — comparison chart strokes animate on load, creating dramatic reveal
- **Infinite scroll:** New clash pairs fade in via `.animate-clash-fade-in` when viewport scrolls past threshold
- **Hover scale:** Interactive elements scale 1→1.025 on hover via `.hover:scale-105`, paired with `transition-cinematic`
- **Focus:** Ring-2 in saffron (0.63 0.21 54), 2px offset, always visible
- **Reduced motion:** All animations disabled if `prefers-reduced-motion: reduce` in media query

## Accessibility & Contrast

- **Foreground on Background:** ΔL = 0.82 (WCAG AAA compliant)
- **Primary on Background:** ΔL = 0.53 (WCAG AA compliant)
- **Button Focus:** Saffron ring-2, 2px offset, always visible
- **Verdict Badges:** Each has ≥4.5:1 contrast (text vs background)
- **Motion:** Respect `prefers-reduced-motion`; disable parallax/stagger on request

## Clash Mode — Hero Feature

**Purpose:** Head-to-head movie & actor comparison showdown, infinite scroll, cinematic aesthetic.

**Layout:** Split-panel (left vs right), bold serif titles (Lora), metric deltas color-coded (green=winner emerald, red=loser burgundy), centered "VS" typography in saffron. Verdict badges (emerald/teal/gold/saffron/red/burgundy) signal performance tiers.

**Visual Hierarchy:** Film titles (display, 28px Lora bold), actor names (subtitle, 18px Lora), metrics table (body, 14px General Sans). Compare screen: side-by-side cards with `shadow-cinematic` elevation, thin top border in chart color (saffron for left, cobalt for right).

**Animation Orchestration:** (1) Page load: fade-in + scale entrance 600ms, (2) Delta metrics appear at 800ms with slide-up, (3) Comparison chart draws on load 1200ms, (4) Infinite scroll: next pair fades in at viewport threshold with staggered card reveal (50ms per card).

**Deltas & Win/Loss:** Green text + emerald badge for winner metrics (e.g., "+45% worldwide"), red text + burgundy badge for loser (e.g., "−12% india nett"). Use `text-[oklch(var(--verdict-blockbuster))]` for wins, `text-[oklch(var(--verdict-disaster))]` for losses.

**Component Tokens:** Use `.verdict-*` badge classes, `.text-india-nett` (saffron), `.text-overseas-usd` (cobalt), `.surface-elevated` for panels, `.animate-clash-*` for motion.

## Signature Details

1. **Saffron+Cobalt Duality:** Every revenue metric automatically color-coded (India=saffron, Overseas=blue) — no manual theming required
2. **Verdict Gradient Saturation:** Badges desaturate from blockbuster→disaster, signaling performance visually
3. **Cinematic Depth:** Cards elevated via subtle shadows + thin golden/saffron bottom accent line on hover
4. **Serif Headers:** Lora display font on all section titles, reinforcing "premium analytics" feel vs generic SaaS UI
5. **Data-First Density:** Responsive grid optimizes for both mobile detail (1 column) and desktop comparison (4+ columns)

## Files & Exports

- `src/frontend/src/index.css` — OKLCH tokens, @font-face, utilities
- `src/frontend/tailwind.config.js` — Custom shadows, borderRadius, keyframes
- `src/frontend/public/assets/fonts/` — Lora, General Sans, JetBrains Mono (woff2)

