# Mommy's Christmas Gift

A daily recipe gift. Shows one random recipe from TheMealDB per day,
with favorites saved locally in the browser.

## Pages
- `index.html` — Today's recipe (24-hour rotation)
- `favorites.html` — Saved favorites with search-by-title

## Structure
- `css/style.css` — Mobile-first styles
- `js/storage.js` — localStorage helpers
- `js/message-service.js` — TheMealDB fetch + 24-hour rotation
- `js/home.js` — Home page wiring
- `js/favorites.js` — Favorites page wiring

## Deploy
Push to `main`. GitHub Pages serves from the repo root.

Live at: https://redmachine6102.github.io/mommys-christmas-gift/