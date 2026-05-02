/**
 * Storage abstraction. The game stores two kinds of data:
 *
 *  - SHARED: synced across all devices in the same game (state, players, chat, votes).
 *  - PERSONAL: stored per device only (your generated id, your auth role, your name).
 *
 * Adapters implement the same minimal interface:
 *   get(key, shared)    -> Promise<value | null>
 *   set(key, value, shared) -> Promise<void>
 *   delete(key, shared) -> Promise<void>
 *
 * To swap backends, change VITE_STORAGE_ADAPTER in .env (or set it at build time).
 */

import { createLocalStorageAdapter } from "./adapters/localStorage.js";
import { createFirebaseAdapter } from "./adapters/firebase.js";

const ADAPTER_NAME = (import.meta.env.VITE_STORAGE_ADAPTER || "localStorage").trim();

let adapter;
function getAdapter() {
  if (adapter) return adapter;
  switch (ADAPTER_NAME) {
    case "firebase":
      adapter = createFirebaseAdapter();
      break;
    case "localStorage":
    default:
      adapter = createLocalStorageAdapter();
      break;
  }
  // Useful debug tag, visible in DevTools
  if (typeof window !== "undefined") {
    window.__DN_STORAGE_ADAPTER__ = ADAPTER_NAME;
  }
  return adapter;
}

/**
 * Read a value. JSON parse is attempted; if the stored value isn't JSON, the raw
 * string is returned. Returns null if the key is missing.
 */
export async function getKey(key, shared = true) {
  try {
    const raw = await getAdapter().get(key, shared);
    if (raw == null) return null;
    if (typeof raw !== "string") return raw;
    try {
      return JSON.parse(raw);
    } catch {
      return raw;
    }
  } catch (err) {
    console.warn("[storage.getKey]", key, err);
    return null;
  }
}

/**
 * Write a value. Non-string values are JSON-stringified first.
 */
export async function setKey(key, value, shared = true) {
  try {
    const serialized = typeof value === "string" ? value : JSON.stringify(value);
    await getAdapter().set(key, serialized, shared);
    return true;
  } catch (err) {
    console.warn("[storage.setKey]", key, err);
    return false;
  }
}

export async function delKey(key, shared = true) {
  try {
    await getAdapter().delete(key, shared);
  } catch (err) {
    console.warn("[storage.delKey]", key, err);
  }
}

export function getAdapterName() {
  return ADAPTER_NAME;
}
