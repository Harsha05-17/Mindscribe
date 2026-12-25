import { parseStoredNotes, serializeNotes } from "./noteStorage.js";

/**
 * Read notes through a storage accessor so restricted browser storage can be
 * handled without breaking the current application session.
 */
export function readNotesFromStorage(getStorage, key) {
  try {
    return parseStoredNotes(getStorage().getItem(key));
  } catch {
    return [];
  }
}

/**
 * Persist notes through a storage accessor. Returns false when storage is
 * unavailable or the browser rejects the write (for example, quota limits).
 */
export function writeNotesToStorage(getStorage, key, notes) {
  try {
    getStorage().setItem(key, serializeNotes(notes));
    return true;
  } catch {
    return false;
  }
}
