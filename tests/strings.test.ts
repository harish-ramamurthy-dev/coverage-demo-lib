import { slugify } from '../src/strings';

// Deliberately minimal baseline: only a single function has partial coverage.
// The coverage agent should fill in tests for truncate, titleCase, countOccurrences,
// and the entire arrays.ts / numbers.ts modules.
describe('slugify', () => {
  it('lowercases and dashes a simple sentence', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  it('strips leading and trailing dashes', () => {
    expect(slugify('  --Hello--  ')).toBe('hello');
  });
});
