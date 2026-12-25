import test from "node:test";
import assert from "node:assert/strict";
import { readNotesFromStorage, writeNotesToStorage } from "../src/lib/browserNoteStorage.js";

const KEY = "mindscribe_notes_test";

test("reads and parses notes through a storage accessor", () => {
  const storage = new Map([[KEY, JSON.stringify([
    { id: "note-1", content: "Hello", createdAt: "2026-05-01T00:00:00.000Z" },
  ])]]);
  const result = readNotesFromStorage(() => ({
    getItem: (key) => storage.get(key) ?? null,
  }), KEY);

  assert.equal(result.length, 1);
  assert.equal(result[0].content, "Hello");
  assert.ok(result[0].createdAt instanceof Date);
});

test("returns an empty list when the storage accessor or read fails", () => {
  assert.deepEqual(readNotesFromStorage(() => {
    throw new Error("Storage is blocked");
  }, KEY), []);

  assert.deepEqual(readNotesFromStorage(() => ({
    getItem() {
      throw new Error("Read denied");
    },
  }), KEY), []);
});

test("writes serialized notes and reports success", () => {
  let storedKey;
  let storedValue;
  const notes = [{ id: "note-2", content: "Saved", createdAt: new Date("2026-05-02T00:00:00.000Z") }];

  const success = writeNotesToStorage(() => ({
    setItem(key, value) {
      storedKey = key;
      storedValue = value;
    },
  }), KEY, notes);

  assert.equal(success, true);
  assert.equal(storedKey, KEY);
  assert.deepEqual(JSON.parse(storedValue), [{
    id: "note-2",
    content: "Saved",
    createdAt: "2026-05-02T00:00:00.000Z",
  }]);
});

test("reports failure when storage access or writes are rejected", () => {
  assert.equal(writeNotesToStorage(() => {
    throw new Error("Storage is blocked");
  }, KEY, []), false);

  assert.equal(writeNotesToStorage(() => ({
    setItem() {
      throw new Error("Quota exceeded");
    },
  }), KEY, []), false);
});
