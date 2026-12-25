export const SPEECH_PREFERENCES_KEY = "mindscribe_speech_preferences_v1";

export const DEFAULT_SPEECH_PREFERENCES = Object.freeze({
  rate: 0.9,
  pitch: 1,
});

const clamp = (value, minimum, maximum, fallback) =>
  typeof value === "number" && Number.isFinite(value)
    ? Math.min(maximum, Math.max(minimum, value))
    : fallback;

export function normalizeSpeechPreferences(value) {
  const candidate = value && typeof value === "object" ? value : {};
  return {
    rate: clamp(candidate.rate, 0.5, 2, DEFAULT_SPEECH_PREFERENCES.rate),
    pitch: clamp(candidate.pitch, 0.5, 2, DEFAULT_SPEECH_PREFERENCES.pitch),
  };
}

export function readSpeechPreferences(
  storageAccessor,
  key = SPEECH_PREFERENCES_KEY,
) {
  try {
    const serialized = storageAccessor().getItem(key);
    if (!serialized) return { ...DEFAULT_SPEECH_PREFERENCES };
    return normalizeSpeechPreferences(JSON.parse(serialized));
  } catch {
    return { ...DEFAULT_SPEECH_PREFERENCES };
  }
}

export function writeSpeechPreferences(
  storageAccessor,
  preferences,
  key = SPEECH_PREFERENCES_KEY,
) {
  try {
    storageAccessor().setItem(
      key,
      JSON.stringify(normalizeSpeechPreferences(preferences)),
    );
    return true;
  } catch {
    return false;
  }
}
