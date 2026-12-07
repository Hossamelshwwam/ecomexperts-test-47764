# Security System Bundle Builder

A React and TypeScript take-home prototype for configuring a home security system. The four-step builder sits alongside a live order review on desktop and stacks vertically on smaller screens. The project uses Vite, Tailwind CSS, and local JSON catalogs.

## Run locally

Use Node.js 22.16.0 and npm. From the project directory, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

```sh
npm run lint     # Check the source
npm run build    # Type-check and create a production build
npm run preview  # Serve the production build locally
```

## Features

- **Four-step builder.** Choose cameras, a plan, sensors, and additional protection. Cameras open first. The active step shows a counter for distinct products, even when several variants of a product are selected.
- **Variant-specific quantities.** Each color or variant has its own quantity. The product stepper edits the active variant, and each variant with a positive quantity appears on its own review line. The builder and review share checkout state, so edits in either place update both.
- **Live order review.** Selections are grouped into Cameras, Sensors, Accessories, and Plan. The review updates line prices, shipping, the compare-at total, and savings as the order changes.
- **Default bundle and save for later.** On the first visit, the app loads [`defaultCheckout.json`](src/data/defaultCheckout.json) and writes it to `localStorage`. **Save my system for later** stores the current selections. On return, the app restores saved product IDs, variant IDs, and quantities that are still valid in the catalog. A saved empty bundle is restored as empty.

## Project structure

| Path                                      | Purpose                                                                            |
| ----------------------------------------- | ---------------------------------------------------------------------------------- |
| `src/components/builder/`                 | Accordion steps, product cards, and variant selection                              |
| `src/components/review/`                  | Order summary, line items, and total calculation                                   |
| `src/components/shared/checkout-context/` | Shared checkout state, quantity updates, and browser persistence                   |
| `src/data/`                               | Product catalogs, shipping options, default selections, and shared pricing helpers |
| `public/assets/`                          | Product images, icons, and fonts                                                   |

## Implementation notes

- Selected cards use a Tailwind ring to highlight the selection without changing card dimensions.
- A 100% discount displays as `FREE`. Prices and savings are calculated in cents to avoid rounding drift.
- Some sample catalog entries have no image. Their cards render with the available product details.
- The prototype includes a shipping promotion. Hardware orders above **$180 after discounts** ship free. Orders at or below the threshold cost **$50** to ship. The subscription price is excluded from the shipping threshold.
- A plan is a single selection. The review displays its monthly price and includes one month's cost in the total.

## Prototype limitations

- Checkout and Learn More are placeholders. The financing label is informational.
- Opening a different step collapses the current step. Clicking the currently open header leaves it expanded.
