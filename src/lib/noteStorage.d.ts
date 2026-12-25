export interface StoredNote {
  id: string;
  content: string;
  createdAt: Date;
}
export function parseStoredNotes(serialized: string | null): StoredNote[];
export function serializeNotes(notes: StoredNote[]): string;
