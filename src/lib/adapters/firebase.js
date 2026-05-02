/**
 * Firebase Realtime Database adapter.
 *
 * Use this for real multi-device gameplay (each player on their own phone).
 *
 * Setup:
 *   1. Create a Firebase project at https://console.firebase.google.com
 *   2. Add a Web App and copy the config to .env (see .env.example).
 *   3. Enable Realtime Database (start in test mode for development).
 *   4. Set VITE_STORAGE_ADAPTER=firebase in your .env.
 *
 * Lazy import: the firebase package is only loaded if this adapter is selected,
 * so users on the localStorage default never download it.
 */

const ROOM = (import.meta.env.VITE_FIREBASE_ROOM || "deep-network").trim();
const SHARED_PATH = `${ROOM}/shared`;
const PERSONAL_PREFIX = "dn:p:"; // personal data still lives in localStorage

function path(key, shared) {
  return shared ? `${SHARED_PATH}/${key}` : null;
}

export function createFirebaseAdapter() {
  // Validate config early with a clear error
  const required = [
    "VITE_FIREBASE_API_KEY",
    "VITE_FIREBASE_DATABASE_URL",
    "VITE_FIREBASE_PROJECT_ID",
    "VITE_FIREBASE_APP_ID",
  ];
  for (const k of required) {
    if (!import.meta.env[k]) {
      throw new Error(
        `Firebase adapter selected but ${k} is missing. ` +
          `Set it in .env (see .env.example) or switch to VITE_STORAGE_ADAPTER=localStorage.`,
      );
    }
  }

  // Lazy-load firebase to keep bundle small for localStorage users
  const initPromise = (async () => {
    const [{ initializeApp }, { getDatabase, ref, get, set, remove }] = await Promise.all([
      import("firebase/app"),
      import("firebase/database"),
    ]);

    const app = initializeApp({
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    });

    return { db: getDatabase(app), ref, get, set, remove };
  })();

  // Personal data is per-device, so we always keep it in localStorage even
  // when the shared adapter is Firebase. This avoids leaking auth/identity
  // between devices that share an internet account.
  function personalKey(key) {
    return PERSONAL_PREFIX + key;
  }

  return {
    async get(key, shared) {
      if (!shared) {
        return typeof window !== "undefined"
          ? window.localStorage.getItem(personalKey(key))
          : null;
      }
      const { db, ref, get } = await initPromise;
      const snap = await get(ref(db, path(key, true)));
      return snap.exists() ? snap.val() : null;
    },
    async set(key, value, shared) {
      if (!shared) {
        if (typeof window !== "undefined") {
          window.localStorage.setItem(personalKey(key), value);
        }
        return;
      }
      const { db, ref, set } = await initPromise;
      await set(ref(db, path(key, true)), value);
    },
    async delete(key, shared) {
      if (!shared) {
        if (typeof window !== "undefined") {
          window.localStorage.removeItem(personalKey(key));
        }
        return;
      }
      const { db, ref, remove } = await initPromise;
      await remove(ref(db, path(key, true)));
    },
  };
}
