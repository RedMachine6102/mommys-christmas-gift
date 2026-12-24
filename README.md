# Mommy's Kitchen

A daily recipe gift. Shows one random recipe from TheMealDB per day,
with favorites saved locally in the browser.

## Pages
- `index.html` — Today's recipe (24-hour rotation)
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

## Structure
- `css/style.css` — Mobile-first styles, light/dark palette
- `js/storage.js` — localStorage helpers
- `js/message-service.js` — TheMealDB fetch + 24-hour rotation
- `js/home.js` — Home page wiring
- `js/favorites.js` — Favorites page wiring

## Deploy
Push to `main`. GitHub Pages serves from the repo root.

Live at: https://redmachine6102.github.io/mommys-christmas-gift/