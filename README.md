# Garuda Finance Console — Logistik Accounting (Preview)

A self-contained static prototype of the **Garuda Finance Console**, a
warm-beige/charcoal/gold accounting UI for a logistik-accounting
workspace. **Demo data only — preview only — no Kledo writes.** No real
ledger, no network calls, no external assets. All figures, names, and
transactions are sample content for layout review.

## Files

- `index.html` — markup, all sections, inline SVG icons
- `styles.css` — warm beige / charcoal / gold theme, responsive layout
- `app.js` — drawer toggle, SPA-style section switching, activity filter,
  search over ledger tables, to-do count, demo-button flash note
- `README.md` — this file

## Running

Open `index.html` directly in a browser. No build step, no server, no CDN.
(Esc closes the mobile drawer.)

## Sections

- **Overview** — hero, metric cards, recent activity, to-do
- **Invoicing** — outstanding/overdue/drafts/paid tiles, invoice table with
  search & filters, new-invoice form, aging bars
- **Expenses** — MTD tiles, new-expense form, spend-by-category bars,
  recent-expenses table
- **Purchasing** — open bills / POs / vendors / cycle tiles, new-PO form,
  top-vendors list, bills table
- **Cash & Bank** — account balances, recent transactions, reconciliation
- **Customers** — directory table with search & tier filter
- **Reports** — P&L / balance sheet / cash-flow cards, report library
- **Settings** & **Help** — preview stubs so the nav has targets

## Demo data conventions

To keep the prototype unambiguously sample-only:

- All customer and vendor names use the `Sample Customer A…J` and
  `Sample Vendor 1…6` (plus `Sample Utility A/B`) naming scheme.
- The active user is shown as `Garuda Ops` with the role `Internal Demo`.
- Email domain in Settings is the reserved-example `garuda-finance.example`.
- Every action button and form triggers a small "Preview only · Demo
  data · No Kledo writes." note rather than persisting anything.

## Design notes

- Palette is warm cream `#F6F1E8`, charcoal `#2B261F`, gold `#B8893A` with
  supporting tints for status (ok / warn / danger / info / mute).
- Sidebar is fixed on desktop (≥ 821 px) and slides in as an off-canvas
  drawer below that, with a scrim, focus management, and Esc-to-close.
- All form fields have `<label>`s, the drawer uses `aria-expanded` /
  `aria-controls` / `aria-current`, the segmented filter uses
  `role="tablist"`, and a skip-link jumps past the chrome.
- Layout is grid + flex with no fixed pixel widths inside cards; tested
  at 390, 768, 1024, and 1440 px — no horizontal overflow.
- Tables are compact and scroll horizontally only inside their own
  container if the viewport is narrow; the surrounding layout never
  scrolls sideways.
- No external services are referenced; no secrets or live keys are
  present in the source.
