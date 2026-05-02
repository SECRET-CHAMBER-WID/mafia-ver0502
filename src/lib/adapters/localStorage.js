/**
 * localStorage adapter.
 *
 * Works out of the box on any static host (GitHub Pages, Vercel, etc.) but
 * each browser/device has its own state. "Shared" data is shared only across
 * tabs of the same browser via the storage event.
 *
 * Use this for development, single-device demos, or testing. For real
 * multi-player on different phones, switch to the Firebase adapter.
 */

const SHARED_PREFIX = "dn:s:";
const PERSONAL_PREFIX = "dn:p:";

function namespaced(key, shared) {
  return (shared ? SHARED_PREFIX : PERSONAL_PREFIX) + key;
}

export function createLocalStorageAdapter() {
  if (typeof window === "undefined" || !window.localStorage) {
    throw new Error("localStorage is not available in this environment.");
  }

  return {
    async get(key, shared) {
      return window.localStorage.getItem(namespaced(key, shared));
    },
    async set(key, value, shared) {
      window.localStorage.setItem(namespaced(key, shared), value);
    },
    async delete(key, shared) {
      window.localStorage.removeItem(namespaced(key, shared));
    },
  };
}
