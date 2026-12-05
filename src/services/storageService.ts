/**
 * Storage abstraction layer.
 * Currently backed by localStorage; structured so a REST or Supabase client
 * can replace these methods without changing UI or context consumers.
 */

const STORAGE_PREFIX = 'beautybliss_v1_';

export const storageService = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}${key}`);
      if (!raw) return fallback;
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
    } catch (err) {
      console.error(`Failed to persist ${key} to localStorage:`, err);
    }
  },

  clearAll(): void {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(STORAGE_PREFIX))
      .forEach((k) => localStorage.removeItem(k));
  },
};
