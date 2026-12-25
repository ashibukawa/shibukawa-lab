// Shared ordering for Home and the full News archive.
// The April 2026 founding announcement must appear before the arrival of students.
// This is independent of source-array position and of the sort implementation.
export function sortNewsItems<T extends { id: string; date: string }>(
  items: readonly T[]
): T[] {
  return [...items].sort((a, b) =>
    b.date.localeCompare(a.date)
  );
}