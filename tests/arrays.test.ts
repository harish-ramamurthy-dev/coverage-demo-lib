import { chunk, unique, groupBy, partition, zip } from '../src/arrays';

describe('chunk', () => {
  it('splits an array into chunks of the given size', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it('produces chunks of exact size when the array divides evenly', () => {
    expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
  });

  it('returns one chunk per element when size is 1', () => {
    expect(chunk([1, 2, 3], 1)).toEqual([[1], [2], [3]]);
  });

  it('returns a single chunk when size equals array length', () => {
    expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]]);
  });

  it('returns an empty array when given an empty array', () => {
    expect(chunk([], 5)).toEqual([]);
  });

  it('works with string elements', () => {
    expect(chunk(['a', 'b', 'c'], 2)).toEqual([['a', 'b'], ['c']]);
  });

  it('throws RangeError when size is zero', () => {
    expect(() => chunk([1, 2], 0)).toThrow(RangeError);
  });

  it('throws RangeError when size is negative', () => {
    expect(() => chunk([1, 2], -1)).toThrow(RangeError);
  });

  it('throws RangeError when size is a non-integer', () => {
    expect(() => chunk([1, 2], 1.5)).toThrow(RangeError);
  });

  it('throws RangeError when size is NaN', () => {
    expect(() => chunk([1, 2], NaN)).toThrow(RangeError);
  });

  it('throws with the expected message', () => {
    expect(() => chunk([1], 0)).toThrow('chunk: size must be a positive integer');
  });
});

describe('unique', () => {
  it('removes duplicate numbers preserving first-occurrence order', () => {
    expect(unique([1, 2, 1, 3, 2])).toEqual([1, 2, 3]);
  });

  it('returns an empty array when given an empty array', () => {
    expect(unique([])).toEqual([]);
  });

  it('returns the same values when all elements are already unique', () => {
    expect(unique([1, 2, 3])).toEqual([1, 2, 3]);
  });

  it('returns a single element when all values are the same', () => {
    expect(unique([7, 7, 7])).toEqual([7]);
  });

  it('removes duplicate strings', () => {
    expect(unique(['a', 'b', 'a', 'c'])).toEqual(['a', 'b', 'c']);
  });

  it('treats NaN as equal to NaN (Set semantics)', () => {
    expect(unique([NaN, NaN])).toEqual([NaN]);
  });

  it('treats -0 and +0 as equal (Set semantics)', () => {
    expect(unique([-0, 0])).toHaveLength(1);
  });
});

describe('groupBy', () => {
  it('groups objects by a string key', () => {
    const items = [
      { type: 'fruit', name: 'apple' },
      { type: 'veggie', name: 'carrot' },
      { type: 'fruit', name: 'banana' },
    ];
    const result = groupBy(items, (x) => x.type);
    expect(result['fruit']).toEqual([
      { type: 'fruit', name: 'apple' },
      { type: 'fruit', name: 'banana' },
    ]);
    expect(result['veggie']).toEqual([{ type: 'veggie', name: 'carrot' }]);
  });

  it('groups numbers by a numeric key', () => {
    expect(groupBy([1, 2, 3, 4], (n) => n % 2)).toEqual({
      0: [2, 4],
      1: [1, 3],
    });
  });

  it('returns an empty object when given an empty array', () => {
    expect(groupBy([], (x) => x)).toEqual({});
  });

  it('puts all items in one group when the key is constant', () => {
    const result = groupBy([1, 2, 3], () => 'all');
    expect(result['all']).toEqual([1, 2, 3]);
  });

  it('creates one group per item when all keys are distinct', () => {
    const result = groupBy(['a', 'b', 'c'], (s) => s);
    expect(Object.keys(result)).toHaveLength(3);
    expect(result['a']).toEqual(['a']);
  });

  it('preserves insertion order within each group', () => {
    const result = groupBy([3, 1, 2, 1, 3], (n) => n);
    expect(result[1]).toEqual([1, 1]);
    expect(result[3]).toEqual([3, 3]);
  });
});

describe('partition', () => {
  it('separates even and odd numbers', () => {
    const [evens, odds] = partition([1, 2, 3, 4, 5], (n) => n % 2 === 0);
    expect(evens).toEqual([2, 4]);
    expect(odds).toEqual([1, 3, 5]);
  });

  it('returns two empty arrays when given an empty array', () => {
    expect(partition([], () => true)).toEqual([[], []]);
  });

  it('puts all items in the passing array when predicate is always true', () => {
    const [pass, fail] = partition([1, 2, 3], () => true);
    expect(pass).toEqual([1, 2, 3]);
    expect(fail).toEqual([]);
  });

  it('puts all items in the failing array when predicate is always false', () => {
    const [pass, fail] = partition([1, 2, 3], () => false);
    expect(pass).toEqual([]);
    expect(fail).toEqual([1, 2, 3]);
  });

  it('preserves relative order in both partitions', () => {
    const [pass, fail] = partition([5, 1, 4, 2, 3], (n) => n > 3);
    expect(pass).toEqual([5, 4]);
    expect(fail).toEqual([1, 2, 3]);
  });

  it('works with string predicates', () => {
    const words = ['hello', 'world', 'hi', 'there'];
    const [short, long] = partition(words, (w) => w.length <= 2);
    expect(short).toEqual(['hi']);
    expect(long).toEqual(['hello', 'world', 'there']);
  });
});

describe('zip', () => {
  it('zips two equal-length arrays into pairs', () => {
    expect(zip([1, 2, 3], ['a', 'b', 'c'])).toEqual([[1, 'a'], [2, 'b'], [3, 'c']]);
  });

  it('returns an empty array when both inputs are empty', () => {
    expect(zip([], [])).toEqual([]);
  });

  it('stops at the shorter first array', () => {
    expect(zip([1, 2], [10, 20, 30])).toEqual([[1, 10], [2, 20]]);
  });

  it('stops at the shorter second array', () => {
    expect(zip([1, 2, 3], [10, 20])).toEqual([[1, 10], [2, 20]]);
  });

  it('returns an empty array when the first array is empty', () => {
    expect(zip([], [1, 2, 3])).toEqual([]);
  });

  it('returns an empty array when the second array is empty', () => {
    expect(zip([1, 2, 3], [])).toEqual([]);
  });

  it('works with single-element arrays', () => {
    expect(zip([42], ['x'])).toEqual([[42, 'x']]);
  });
});
