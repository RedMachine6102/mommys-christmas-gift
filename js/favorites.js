(function () {
  const listEl = document.getElementById('favorites-list');
  const searchEl = document.getElementById('favorites-search');
  const emptyEl = document.getElementById('favorites-empty');
  const noResultsEl = document.getElementById('favorites-no-results');

  let allFavorites = [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function previewText(fav) {
    if (fav.ingredients && fav.ingredients.length) {
      const names = fav.ingredients.slice(0, 4).map((i) => i.name);
      const preview = names.join(', ');
      return fav.ingredients.length > 4
        ? `${preview}, +${fav.ingredients.length - 4} more`
        : preview;
    }
    return '';
  }

  function renderList(filter) {
    const query = (filter || '').trim().toLowerCase();
    const visible = query
      ? allFavorites.filter((f) => f.title.toLowerCase().includes(query))
      : allFavorites;

    listEl.innerHTML = '';

    if (!allFavorites.length) {
      emptyEl.hidden = false;
      noResultsEl.hidden = true;
      return;
    }
    emptyEl.hidden = true;

    if (!visible.length) {
      noResultsEl.hidden = false;
      return;
    }
    noResultsEl.hidden = true;

    visible.forEach((fav) => {
      const li = document.createElement('li');
      li.className = 'favorite-item';

      const metaParts = [fav.category, fav.area, fav.source].filter(Boolean);
      const meta = metaParts.map(escapeHtml).join(' · ');

      li.innerHTML = `
        <h3 class="favorite-title">${escapeHtml(fav.title)}</h3>
        <p class="favorite-meta">${meta}</p>
        <p class="favorite-body">${escapeHtml(previewText(fav))}</p>
        <button
          class="btn btn-secondary favorite-remove"
          type="button"
          data-id="${escapeHtml(fav.id)}"
          aria-label="Remove ${escapeHtml(fav.title)} from favorites"
        >Remove</button>
      `;
      listEl.appendChild(li);
    });
  }

  listEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.favorite-remove');
    if (!btn) return;
    const id = btn.dataset.id;
    window.GiftStorage.removeFavorite(id);
    allFavorites = window.GiftStorage.getFavorites();
    renderList(searchEl.value);
  });

  searchEl.addEventListener('input', () => renderList(searchEl.value));

  document.addEventListener('DOMContentLoaded', () => {
    allFavorites = window.GiftStorage.getFavorites();
    renderList('');
  });
})();