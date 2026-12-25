import type { Note } from "../components/Dashboard";

export function readNotesFromStorage(
  getStorage: () => Pick<Storage, "getItem">,
  key: string,
): Note[];

export function writeNotesToStorage(
  getStorage: () => Pick<Storage, "setItem">,
  key: string,
  notes: Note[],
): boolean;
