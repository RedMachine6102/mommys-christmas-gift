# Mommy's Kitchen

A daily recipe gift. Shows three random recipes from TheMealDB per day,
with favorites saved locally in the browser.

## Pages
- `index.html` — Today's recipes (3 per day, reset at Central midnight)
- `favorites.html` — Saved favorites with search-by-title

## Theme
Light and dark themes follow the device's `prefers-color-scheme` setting.
No toggle, no JavaScript — the palette is defined as CSS custom properties
in `css/style.css` with a `@media (prefers-color-scheme: dark)` override.

### Palette
Vietnamese-inspired: gold, black lacquer, lacquer red, jade, ivory silk.

| Token | Light | Dark |
|---|---|---|
| `--color-bg` | `#FAF6EE` | `#121212` |
| `--color-surface` | `#FFFFFF` | `#1E1B18` |
| `--color-text` | `#1A1A1A` | `#F2EBDC` |
| `--color-primary` | `#C9A227` | `#E5C158` |
| `--color-accent` | `#A31F24` | `#E85D5D` |
| `--color-success` | `#2E7D5B` | `#5FA88A` |

## Daily rotation
- 3 recipes are fetched on the first visit of each Central-time calendar day.
- Cache is keyed by `recipe:daily` in `localStorage` with a `dayKey` of `YYYY-MM-DD` (America/Chicago).
- On load, the cache is reused if `dayKey` matches today; otherwise 3 fresh recipes are fetched.
- A timer reloads the page at the next Central midnight; `visibilitychange` catches tabs that were backgrounded.
- No backend, no cron job — the logic runs entirely in the browser.

## Structure
- `css/style.css` — Mobile-first styles, light/dark palette
- `js/storage.js` — localStorage helpers (`recipe:favorites`, `recipe:daily`)
- `js/message-service.js` — TheMealDB fetch, Central-time daily cache
- `js/home.js` — Home page wiring (multi-card render, favorite toggles)
- `js/favorites.js` — Favorites page wiring (search, remove)

## Deploy
Push to `main`. GitHub Pages serves from the repo root.

Live at: https://redmachine6102.github.io/mommys-christmas-gift/