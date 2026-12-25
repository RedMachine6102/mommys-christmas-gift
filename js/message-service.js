(function () {
  const API_URL = 'https://www.themealdb.com/api/json/v1/1/random.php';
  const CENTRAL_TZ = 'America/Chicago'; // for fixed CST (UTC-6), see note below
  const DAILY_COUNT = 3;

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

  async function fetchDailyMessages() {
    const results = await Promise.allSettled([
      fetchNewMessage(),
      fetchNewMessage(),
      fetchNewMessage(),
    ]);
    const seen = new Set();
    const messages = [];
    for (const r of results) {
      if (r.status === 'fulfilled' && !seen.has(r.value.id)) {
        seen.add(r.value.id);
        messages.push(r.value);
      }
    }
    if (messages.length === 0) throw new Error('No recipes fetched');
    return messages;
  }

  function getCentralDayKey(date = new Date()) {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: CENTRAL_TZ,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date); // "YYYY-MM-DD"
  }

  function centralWallToUtcMs(year, month, day, hour = 0, minute = 0, second = 0) {
    const guess = Date.UTC(year, month - 1, day, hour, minute, second);
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: CENTRAL_TZ,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const parts = Object.fromEntries(
      fmt.formatToParts(new Date(guess)).map((p) => [p.type, p.value])
    );
    const shownMs = Date.UTC(
      Number(parts.year),
      Number(parts.month) - 1,
      Number(parts.day),
      Number(parts.hour),
      Number(parts.minute),
      Number(parts.second)
    );
    return guess - (shownMs - guess);
  }

  function nextCentralMidnightUtcMs(now = new Date()) {
    const todayKey = getCentralDayKey(now);
    const [y, m, d] = todayKey.split('-').map(Number);
    return centralWallToUtcMs(y, m, d + 1, 0, 0, 0);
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

  function isValidDaily(daily) {
    return (
      daily &&
      typeof daily === 'object' &&
      typeof daily.dayKey === 'string' &&
      Array.isArray(daily.messages) &&
      daily.messages.length > 0 &&
      daily.messages.every(isValidMessage)
    );
  }

  async function getDailyMessages() {
    const cached = window.GiftStorage.getDaily();
    const todayKey = getCentralDayKey();

    if (cached && isValidDaily(cached) && cached.dayKey === todayKey) {
      return cached.messages;
    }

    const messages = await fetchDailyMessages();
    window.GiftStorage.setDaily({
      dayKey: todayKey,
      messages,
      fetchedAt: Date.now(),
    });
    return messages;
  }

  function msUntilNextRefresh() {
    return Math.max(1000, nextCentralMidnightUtcMs() - Date.now());
  }

  window.GiftMessages = {
    getDailyMessages,
    fetchNewMessage,
    msUntilNextRefresh,
  };
})();