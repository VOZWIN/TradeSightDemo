# TradeSight — Interactive Demo

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FVOZWIN%2FTradeSightDemo)

Clickable Next.js demo for the TradeSight client pitch. Walks through the contractor flow: GPS arrival → live CV scan → AI-assisted line items → branded quote PDF → sent.

The visual identity is industrial / blueprint / contractor's notebook — the look is the hook.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build & deploy

```bash
npm run build
```

The app is fully static (all 9 routes prerendered). Deploys to Vercel with **zero config** — push to a connected GitHub repo or run `vercel deploy`.

## Screen flow

The demo is a 9-screen click-through. Routes are linkable, so individual screens can be jumped to during a pitch.

| #  | Path           | Screen      | What it shows                                                     |
|----|----------------|-------------|-------------------------------------------------------------------|
| 00 | `/`            | HOME        | Dashboard — KPIs, primary "SCAN A SITE" CTA, recent jobs.         |
| 01 | `/locate`      | LOCATE      | GPS arrival; municipal/provincial/federal codes load in sequence. |
| 02 | `/capture`     | CAPTURE     | Live CV viewfinder with detection chips & sweeping scan line.     |
| 03 | `/analyse`     | ANALYSE     | Detected items + auto-inserted compliance lines.                  |
| 04 | `/quote`       | QUOTE       | Editable line items with code citations, totals.                  |
| 05 | `/compliance`  | COMPLIANCE  | Three-tier code check, "ALL CLEAR" banner, auto-inserts.          |
| 06 | `/roof`        | ROOF        | Aerial roof analyser — segments, pitch, wind/snow/fire metrics.   |
| 07 | `/pdf`         | PDF         | Client-facing branded quote document.                             |
| 08 | `/sent`        | SENT        | Confirmation with audit summary + next-steps panel.               |

### How to drive the demo live

- **Click through normally**: Home → SCAN A SITE → (codes auto-load) → START QUOTE → tap shutter → BUILD QUOTE → SEND QUOTE → SEND TO CLIENT → SENT.
- **Floating "Demo Flow" button** (bottom-left of the page): jumps directly to any screen — useful when a question pulls you off the linear path.
- **Keyboard shortcuts**:
  - `←` / `→` — previous / next screen
  - `0`–`8` — jump to screen by index
  - `?` — toggle the demo flow menu
  - `Esc` — close the menu

## Stack

- **Next.js 14** (App Router) + **TypeScript** — all routes statically prerendered.
- **Tailwind CSS** — design tokens defined as CSS variables in `app/globals.css`, exposed to Tailwind via `tailwind.config.ts`.
- **next/font/google** — Bebas Neue (display), DM Sans (body), JetBrains Mono (mono labels).
- All "imagery" is inline SVG. No raster assets.

## Project structure

```
app/
  layout.tsx              # Root layout, fonts
  globals.css             # Design tokens (CSS vars) + base styles
  (demo)/
    layout.tsx            # Phone frame + demo flow menu wrap every screen
    page.tsx              # Home (route: /)
    locate/page.tsx       # GPS arrival
    capture/page.tsx      # CV viewfinder
    analyse/page.tsx      # Detected items
    quote/page.tsx        # Line items
    compliance/page.tsx   # 3-tier check
    roof/page.tsx         # Aerial roof
    pdf/page.tsx          # Quote PDF preview
    sent/page.tsx         # Delivered confirmation
components/
  PhoneFrame.tsx          # Desktop wraps screens in Android phone bezel
  DemoFlowMenu.tsx        # Presenter shortcut + keyboard handler
  AppBar.tsx              # Top app bar with title stack + back/action
  BottomNav.tsx           # 5-tab navigation
  StatusBar.tsx           # Mobile status bar (time, signal, battery)
  Fab.tsx                 # Pill or round floating action button
  StatCard.tsx            # Metric card with bottom stripe
  JobRow.tsx              # Recent job line on dashboard
  LineItemRow.tsx         # Editable quote line w/ flag stripe
  TierRow.tsx             # Compliance tier card
  GeoBadge.tsx            # Pulsing compliance pill
  ScreenContainer.tsx     # Per-screen entry animation wrapper
  visuals/
    MapLocate.tsx         # Locate-screen blueprint map
    RoomScene.tsx         # Capture-screen rendered room
    RoofAerial.tsx        # Roof-screen aerial view
lib/
  demo-data.ts            # All hard-coded demo values (one source of truth)
  utils.ts                # cn + currency helpers
```

## Design tokens

Defined as space-separated RGB triplets in `app/globals.css` so Tailwind's `<alpha-value>` syntax works cleanly.

```css
:root {
  --ink:         13 14 15;
  --steel:       43 58 74;
  --steel-2:     26 37 48;
  --paper:       245 242 235;
  --paper-dim:   233 227 212;
  --amber:       232 160 32;
  --amber-light: 252 212 122;
  --rust:        201 79 44;
  --geo:         42 110 78;
  --geo-bright:  110 207 159;
  --geo-light:   212 237 226;
  --rule:        208 201 188;
  --rule-dark:   58 74 90;
  --slate:       138 155 168;
}
```

Visual rules:
- **Sharp corners everywhere** (`border-radius: 0`). Only the FAB, geo dots, and avatar break this.
- **Mono section labels prefixed with `//`** — `// COMPLIANCE.CHECK`, `// DETECTED`, etc.
- **Left-border stripes** (3px) on cards: amber = active/draft, geo-green = compliant, rust = warning.
- **Geo green** is the compliance/location colour and only appears on those moments.

## Demo data

Everything lives in `lib/demo-data.ts`:

- **Contractor** — Mike's Electric · ESA #7000219 · Toronto, ON
- **Site** — 142 Oak Street, Toronto, ON M5V 2H1 (43.6532° N, 79.3832° W)
- **Client** — Jay Patel · jay.patel@mail.com
- **Job** — Bathroom Reno · Quote #2856 · 2026-05-07
- **Subtotal** $3,406 · HST 13% $442.78 · **Total CAD $3,851**
- **Roof** — 2,840 sq ft · 6/12 pitch · 4 planes + dormer · wind 0.55 kPa · snow 1.20 kPa · fire CL.A

To customize copy, edit `lib/demo-data.ts` — every screen reads from there.

## Known scope (it's a demo)

- No persistence — refresh resets toggles.
- No real APIs, no auth, no actual file generation.
- "Send to client" advances to the confirmation screen but doesn't email anyone.
- Bottom-nav "Jobs" and "Me" tabs are placeholders.

## License

Internal pitch artifact for VOZWIN. Not for redistribution.
