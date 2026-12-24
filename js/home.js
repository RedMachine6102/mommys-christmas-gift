(function () {
  const card = document.getElementById('current-message');
  const toggleBtn = document.getElementById('favorite-toggle');
  const feedback = document.getElementById('favorite-feedback');

  let currentMessage = null;
  let feedbackTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderIngredients(ingredients) {
    if (!ingredients || !ingredients.length) return '';
    const items = ingredients
      .map(
        (i) =>
          `<li><span class="ing-measure">${escapeHtml(i.measure)}</span>${escapeHtml(i.name)}</li>`
      )
      .join('');
    return `<h3>Ingredients</h3><ul class="ingredients">${items}</ul>`;
  }

  function renderInstructions(text) {
    if (!text) return '';
    const steps = text
      .split(/\r?\n+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (!steps.length) return '';
    const items = steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('');
    return `<h3>Instructions</h3><ol class="instructions">${items}</ol>`;
  }

  function renderMessage(message) {
    const metaParts = [message.category, message.area, message.source].filter(Boolean);
    const meta = metaParts.map(escapeHtml).join(' · ');
    const image = message.image
      ? `<img class="recipe-image" src="${escapeHtml(message.image)}" alt="${escapeHtml(
          message.title
        )}" loading="lazy" />`
      : '';

    card.innerHTML = `
      <p class="message-type">Recipe</p>
      ${image}
      <h2 class="recipe-title">${escapeHtml(message.title)}</h2>
      <p class="message-meta">${meta}</p>
      ${renderIngredients(message.ingredients)}
      ${renderInstructions(message.instructions)}
    `;
  }

  function updateToggleButton() {
    if (!currentMessage) return;
    const fav = window.GiftStorage.isFavorite(currentMessage.id);
    toggleBtn.textContent = fav ? 'Remove from Favorites' : 'Add to Favorites';
    toggleBtn.classList.toggle('btn-primary', !fav);
    toggleBtn.classList.toggle('btn-secondary', fav);
  }

  function showFeedback(text, kind) {
    feedback.textContent = text;
    feedback.classList.remove('feedback-success', 'feedback-removed');
    if (kind === 'success') feedback.classList.add('feedback-success');
    if (kind === 'removed') feedback.classList.add('feedback-removed');
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => {
      feedback.textContent = '';
      feedback.classList.remove('feedback-success', 'feedback-removed');
    }, 2000);
  }

  toggleBtn.addEventListener('click', () => {
    if (!currentMessage) return;

    if (window.GiftStorage.isFavorite(currentMessage.id)) {
      window.GiftStorage.removeFavorite(currentMessage.id);
      updateToggleButton();
      showFeedback('Removed', 'removed');
    } else {
      window.GiftStorage.addFavorite(currentMessage);
      updateToggleButton();
      showFeedback(
        window.GiftStorage.isFavorite(currentMessage.id) ? 'Saved!' : 'Could not save',
        'success'
      );
    }
  });

  async function init() {
    try {
      const { message, fetchedAt } = await window.GiftMessages.getTodaysMessage();
      currentMessage = message;
      renderMessage(message);
      updateToggleButton();

      const remaining = Math.max(1000, window.GiftMessages.msUntilRefresh(fetchedAt));
      setTimeout(() => window.location.reload(), remaining);
    } catch (err) {
      card.innerHTML = `<p class="loading">Couldn't load today's recipe. Try refreshing.</p>`;
      console.error(err);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();