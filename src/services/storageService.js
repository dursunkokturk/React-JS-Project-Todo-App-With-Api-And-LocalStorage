// localStorage ile konusan en alt katman
export const storageService = {
  getString(key, fallback = null) {
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch {
      return fallback;
    }
  },

  setString(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.error('localStorage yazma hatasi', error);
    }
  },

  getJSON(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  setJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('localStorage yazma hatasi', error);
    }
  },
};