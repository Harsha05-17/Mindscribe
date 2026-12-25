export interface SpeechPreferences {
  rate: number;
  pitch: number;
}

export const SPEECH_PREFERENCES_KEY: string;
export const DEFAULT_SPEECH_PREFERENCES: Readonly<SpeechPreferences>;
export function normalizeSpeechPreferences(value: unknown): SpeechPreferences;
export function readSpeechPreferences(
  storageAccessor: () => Pick<Storage, "getItem">,
  key?: string,
): SpeechPreferences;
export function writeSpeechPreferences(
  storageAccessor: () => Pick<Storage, "setItem">,
  preferences: SpeechPreferences,
  key?: string,
): boolean;
