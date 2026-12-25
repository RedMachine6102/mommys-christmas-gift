(function () {
  const KEYS = {
    FAVORITES: 'recipe:favorites',
    DAILY: 'recipe:daily',
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage unavailable or full — fail silently
    }
  }

  window.GiftStorage = {
    getFavorites() {
      const list = readJSON(KEYS.FAVORITES, []);
      return Array.isArray(list) ? list : [];
    },

    saveFavorites(list) {
      writeJSON(KEYS.FAVORITES, list);
    },

    addFavorite(message) {
      const list = this.getFavorites();
      if (list.some((m) => m.id === message.id)) return list;
      const next = [message, ...list];
      this.saveFavorites(next);
      return next;
    },

    removeFavorite(id) {
      const list = this.getFavorites().filter((m) => m.id !== id);
      this.saveFavorites(list);
      return list;
    },

    isFavorite(id) {
      return this.getFavorites().some((m) => m.id === id);
    },

    getDaily() {
      return readJSON(KEYS.DAILY, null);
    },

    setDaily(daily) {
      writeJSON(KEYS.DAILY, daily);
    },
  };
})();