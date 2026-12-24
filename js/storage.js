(function () {
  const KEYS = {
    FAVORITES: 'recipe:favorites',
    CURRENT_MESSAGE: 'recipe:currentMessage',
    CURRENT_MESSAGE_AT: 'recipe:currentMessageAt',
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

    getCurrentMessage() {
      const message = readJSON(KEYS.CURRENT_MESSAGE, null);
      const fetchedAt = readJSON(KEYS.CURRENT_MESSAGE_AT, 0);
      if (!message) return null;
      return { message, fetchedAt };
    },

    setCurrentMessage(message, fetchedAt) {
      writeJSON(KEYS.CURRENT_MESSAGE, message);
      writeJSON(KEYS.CURRENT_MESSAGE_AT, fetchedAt);
    },
  };
})();