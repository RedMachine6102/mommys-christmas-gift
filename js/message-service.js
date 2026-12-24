(function () {
  const ONE_DAY = 24 * 60 * 60 * 1000;
  const API_URL = 'https://www.themealdb.com/api/json/v1/1/random.php';

  function normalize(raw) {
    const meal = raw && raw.meals && raw.meals[0];
    if (!meal) throw new Error('No meal returned');

    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const name = (meal[`strIngredient${i}`] || '').trim();
      const measure = (meal[`strMeasure${i}`] || '').trim();
      if (name) ingredients.push({ name, measure });
    }

    return {
      id: `recipe-${meal.idMeal}`,
      type: 'recipe',
      title: meal.strMeal,
      category: meal.strCategory || '',
      area: meal.strArea || '',
      source: 'TheMealDB',
      image: meal.strMealThumb || '',
      ingredients,
      instructions: (meal.strInstructions || '').trim(),
    };
  }

  async function fetchNewMessage() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const data = await res.json();
    return normalize(data);
  }

  function isValidMessage(m) {
    return (
      m &&
      typeof m === 'object' &&
      typeof m.id === 'string' &&
      typeof m.title === 'string' &&
      m.type === 'recipe' &&
      Array.isArray(m.ingredients)
    );
  }

  async function getTodaysMessage() {
    const cached = window.GiftStorage.getCurrentMessage();
    const now = Date.now();

    if (
      cached &&
      isValidMessage(cached.message) &&
      now - cached.fetchedAt < ONE_DAY
    ) {
      return { message: cached.message, fetchedAt: cached.fetchedAt };
    }

    const message = await fetchNewMessage();
    window.GiftStorage.setCurrentMessage(message, now);
    return { message, fetchedAt: now };
  }

  function msUntilRefresh(fetchedAt) {
    return Math.max(0, ONE_DAY - (Date.now() - fetchedAt));
  }

  window.GiftMessages = {
    ONE_DAY,
    getTodaysMessage,
    fetchNewMessage,
    msUntilRefresh,
  };
})();