/**
 * Pure note-storage helpers shared by the application and Node's built-in test runner.
 * These helpers validate persisted data; they never access browser storage themselves.
 */
export function parseStoredNotes(serialized) {
  if (!serialized) return [];
  try {
    const parsed = JSON.parse(serialized);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((note) => note !== null && typeof note === "object" &&
        typeof note.id === "string" && typeof note.content === "string" &&
        typeof note.createdAt === "string")
      .map((note) => ({ ...note, createdAt: new Date(note.createdAt) }))
      .filter((note) => !Number.isNaN(note.createdAt.getTime()));
  } catch {
    return [];
  }
}
export function serializeNotes(notes) {
  return JSON.stringify(notes);
}
