import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SPEECH_PREFERENCES,
  normalizeSpeechPreferences,
  readSpeechPreferences,
  writeSpeechPreferences,
} from "../src/lib/speechPreferences.js";

test("normalizes missing and non-numeric values to safe defaults", () => {
  assert.deepEqual(normalizeSpeechPreferences(null), DEFAULT_SPEECH_PREFERENCES);
  assert.deepEqual(normalizeSpeechPreferences({ rate: "fast", pitch: NaN }), {
    rate: 0.9,
    pitch: 1,
  });
});

test("clamps speech rate and pitch to browser-supported application bounds", () => {
  assert.deepEqual(normalizeSpeechPreferences({ rate: 9, pitch: -1 }), {
    rate: 2,
    pitch: 0.5,
  });
});

test("reads valid preferences from storage", () => {
  const storage = {
    getItem: () => JSON.stringify({ rate: 1.25, pitch: 1.1 }),
  };
  assert.deepEqual(readSpeechPreferences(() => storage), {
    rate: 1.25,
    pitch: 1.1,
  });
});

test("falls back safely for corrupt or unavailable storage", () => {
  assert.deepEqual(
    readSpeechPreferences(() => ({ getItem: () => "{invalid" })),
    DEFAULT_SPEECH_PREFERENCES,
  );
  assert.deepEqual(
    readSpeechPreferences(() => { throw new Error("blocked"); }),
    DEFAULT_SPEECH_PREFERENCES,
  );
});

test("persists normalized preferences and reports storage failures", () => {
  let saved = "";
  const storage = { setItem: (_key, value) => { saved = value; } };
  assert.equal(writeSpeechPreferences(() => storage, { rate: 4, pitch: 1.2 }), true);
  assert.deepEqual(JSON.parse(saved), { rate: 2, pitch: 1.2 });
  assert.equal(
    writeSpeechPreferences(() => { throw new Error("blocked"); }, { rate: 1, pitch: 1 }),
    false,
  );
});
