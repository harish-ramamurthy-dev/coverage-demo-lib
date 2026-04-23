/**
 * Clamp a number between a minimum and maximum bound (inclusive).
 * Throws if `min` is greater than `max`.
 */
export function clamp(value: number, min: number, max: number): number {
  if (min > max) {
    throw new RangeError('clamp: min must be <= max');
  }
  if (value < min) {
    return min;
  }
  if (value > max) {
    return max;
  }
  return value;
}

/**
 * Round a number to a fixed number of decimal places.
 * Uses standard half-to-even is NOT applied — this is simple half-away-from-zero.
 */
export function roundTo(value: number, decimals: number): number {
  if (!Number.isInteger(decimals) || decimals < 0) {
    throw new RangeError('roundTo: decimals must be a non-negative integer');
  }
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

/**
 * Compute the arithmetic mean of a non-empty array of numbers.
 * Throws if the array is empty.
 */
export function mean(values: readonly number[]): number {
  if (values.length === 0) {
    throw new RangeError('mean: values must be non-empty');
  }
  let sum = 0;
  for (const v of values) {
    sum += v;
  }
  return sum / values.length;
}

/**
 * Check whether a number is within [min, max] inclusive.
 */
export function isWithin(value: number, min: number, max: number): boolean {
  return value >= min && value <= max;
}
