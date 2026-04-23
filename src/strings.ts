/**
 * Convert a string into a URL-friendly slug.
 * Lowercases, trims, collapses whitespace and non-alphanumerics into dashes.
 */
export function slugify(input: string): string {
  if (typeof input !== 'string') {
    throw new TypeError('slugify: input must be a string');
  }
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncate a string to a maximum length, appending an ellipsis if it was cut.
 * If the string is shorter than or equal to `max`, it is returned unchanged.
 */
export function truncate(input: string, max: number, ellipsis = '…'): string {
  if (max < 0) {
    throw new RangeError('truncate: max must be non-negative');
  }
  if (input.length <= max) {
    return input;
  }
  if (max <= ellipsis.length) {
    return ellipsis.slice(0, max);
  }
  return input.slice(0, max - ellipsis.length) + ellipsis;
}

/**
 * Convert a string to Title Case, preserving existing word boundaries.
 * Does not attempt to handle acronyms or small words (e.g. "of", "the").
 */
export function titleCase(input: string): string {
  return input
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 0)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Count occurrences of a non-empty substring in a string.
 * Returns 0 if `needle` is empty.
 */
export function countOccurrences(haystack: string, needle: string): number {
  if (needle.length === 0) {
    return 0;
  }
  let count = 0;
  let index = 0;
  while ((index = haystack.indexOf(needle, index)) !== -1) {
    count += 1;
    index += needle.length;
  }
  return count;
}
