# EcomExperts — Frontend Take-Home Bundle Builder

A responsive React + TypeScript prototype for a multi-step home security bundle builder. Product data is JSON-driven, variants have independent quantities, the review panel is derived from the same cart state, and the shopper can save/restore a bundle with localStorage.

## Features

- Four-step accordion builder (cameras, plan, sensors, extra protection); first step opens by default.
- Product cards are rendered from `src/data/products.json`.
- Variant quantities are tracked independently by `productId + variantId`.
- The card stepper edits the currently active variant; the review panel lists every selected variant separately.
- Shared state (Zustand) keeps product cards and review lines synchronized.
- Live subtotal, compare-at total, savings, and bundle total.
- Seeded initial bundle: two cameras, sensors, hub, MicroSD accessory, and Cam Unlimited plan.
- Save/restore configuration with localStorage; the saved active step and active variants are restored too.
- Responsive desktop two-column layout and mobile stacked layout.
- Checkout is a confirmation placeholder.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

Create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/       ProductCard, QuantityStepper, ReviewPanel
  data/             products.json (catalog + initial seed)
  store/            Zustand bundle store
  types/            shared TypeScript types
  utils/            pricing helpers
  App.tsx           accordion and page composition
  styles.css        responsive design system and component styles
```

## Implementation decisions

- **Single source of truth:** all selected quantities live in one Zustand store. The review panel does not maintain a second cart state.
- **Variant identity:** a cart line is identified by product ID and optional variant ID, so adding a second color never overwrites the first color's quantity.
- **Derived totals:** prices and savings are calculated from product data and current cart lines rather than stored as mutable state.
- **Persistence:** only the shopper's configuration is saved in localStorage under `ecomexperts-security-bundle-v1`; the catalog remains in JSON.
- **Preselected bundle items:** sensors, required hub, accessory, and plan are seeded as included items and displayed in the review panel. They are not editable in the builder view, matching the supplied brief.
- **No backend:** a local JSON catalog is sufficient for the requested prototype.

## Notes / tradeoffs

- The supplied Figma screenshots are visual references; exact Figma inspect measurements and original image exports were not available. Product imagery uses Wyze CDN URLs where available and representative fallback imagery for included items. Replace image URLs in `products.json` with approved exported assets for exact visual parity.
- Product prices are seeded to match the supplied screenshot as closely as legible; confirm against the original Figma/source catalog if exact commercial pricing is required.
- The financing line, shipping, and checkout are presentational prototype elements. Checkout does not create an order.
- `Learn More` expands a short inline description; product details are intentionally kept lightweight for this take-home.

## Suggested next polish

1. Replace remote image URLs with local optimized assets exported from the design/source catalog.
2. Verify exact spacing, type scale, and color tokens in Figma Dev Mode.
3. Add unit tests around variant identity, quantity updates, persistence, and pricing if test coverage is expected.
