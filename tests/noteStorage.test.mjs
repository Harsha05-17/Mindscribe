import test from "node:test";
import assert from "node:assert/strict";
import { parseStoredNotes, serializeNotes } from "../src/lib/noteStorage.js";

test("returns an empty list for missing storage", () => {
  assert.deepEqual(parseStoredNotes(null), []);
  assert.deepEqual(parseStoredNotes(""), []);
});
test("returns an empty list for malformed JSON and non-array JSON", () => {
  assert.deepEqual(parseStoredNotes("{not-json"), []);
  assert.deepEqual(parseStoredNotes(JSON.stringify({ id: "1" })), []);
  assert.deepEqual(parseStoredNotes("null"), []);
});
test("filters malformed records and invalid timestamps", () => {
  const input = JSON.stringify([
    { id: "ok", content: "Hello", createdAt: "2026-01-02T03:04:05.000Z" },
    { id: 2, content: "Bad id", createdAt: "2026-01-02T03:04:05.000Z" },
    { id: "2", content: null, createdAt: "2026-01-02T03:04:05.000Z" },
    { id: "3", content: "Bad date", createdAt: "not-a-date" },
    null,
  ]);
  const notes = parseStoredNotes(input);
  assert.equal(notes.length, 1);
  assert.equal(notes[0].id, "ok");
  assert.equal(notes[0].content, "Hello");
  assert.ok(notes[0].createdAt instanceof Date);
  assert.equal(notes[0].createdAt.toISOString(), "2026-01-02T03:04:05.000Z");
});
test("round-trips valid notes through serialization and parsing", () => {
  const original = [{ id: "note-1", content: "I need water.", createdAt: new Date("2026-03-04T05:06:07.000Z") }];
  assert.deepEqual(parseStoredNotes(serializeNotes(original)), original);
});
test("preserves Unicode and multiline note content", () => {
  const original = [{ id: "unicode", content: "வணக்கம் 👋\nI need help.", createdAt: new Date("2026-04-05T00:00:00.000Z") }];
  assert.deepEqual(parseStoredNotes(serializeNotes(original)), original);
});
