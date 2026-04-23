import { chunk, unique, groupBy, partition, zip } from '../src/arrays';

describe('chunk', () => {
  it('splits an array into equally-sized chunks', () => {
    expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
  });

  it('produces a smaller final chunk when array length is not divisible by size', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it('returns a single chunk when size equals array length', () => {
    expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]]);
  });

  it('returns each element in its own chunk when size is 1', () => {
    expect(chunk(['a', 'b', 'c'], 1)).toEqual([['a'], ['b'], ['c']]);
  });

  it('returns an empty array for an empty input', () => {
    expect(chunk([], 5)).toEqual([]);
  });

  it('works with strings', () => {
    expect(chunk(['x', 'y', 'z', 'w'], 3)).toEqual([['x', 'y', 'z'], ['w']]);
  });

  it('throws RangeError when size is zero', () => {
    expect(() => chunk([1, 2, 3], 0)).toThrow(RangeError);
    expect(() => chunk([1, 2, 3], 0)).toThrow('chunk: size must be a positive integer');
  });

  it('throws RangeError when size is negative', () => {
    expect(() => chunk([1, 2, 3], -1)).toThrow(RangeError);
  });

  it('throws RangeError when size is a non-integer', () => {
    expect(() => chunk([1, 2, 3], 1.5)).toThrow(RangeError);
  });

  it('throws RangeError when size is NaN', () => {
    expect(() => chunk([1, 2, 3], NaN)).toThrow(RangeError);
  });

  it('throws RangeError when size is Infinity', () => {
    expect(() => chunk([1, 2, 3], Infinity)).toThrow(RangeError);
  });

  it('does not mutate the input array', () => {
    const input = [1, 2, 3, 4];
    chunk(input, 2);
    expect(input).toEqual([1, 2, 3, 4]);
  });
});

describe('unique', () => {
  it('removes duplicate numbers, keeping first occurrence order', () => {
    expect(unique([1, 2, 1, 3, 2])).toEqual([1, 2, 3]);
  });

  it('removes duplicate strings', () => {
    expect(unique(['a', 'b', 'a', 'c'])).toEqual(['a', 'b', 'c']);
  });

  it('returns an empty array for empty input', () => {
    expect(unique([])).toEqual([]);
  });

  it('returns the same elements when there are no duplicates', () => {
    expect(unique([1, 2, 3])).toEqual([1, 2, 3]);
  });

  it('handles an array where every element is the same', () => {
    expect(unique([5, 5, 5, 5])).toEqual([5]);
  });

  it('treats NaN as equal to itself (Set semantics)', () => {
    expect(unique([NaN, NaN])).toEqual([NaN]);
  });

  it('treats +0 and -0 as equal (SameValueZero)', () => {
    expect(unique([0, -0, 0])).toHaveLength(1);
  });

  it('does not deduplicate distinct object references', () => {
    const a = { x: 1 };
    const b = { x: 1 };
    expect(unique([a, b, a])).toEqual([a, b]);
  });

  it('does not mutate the input array', () => {
    const input = [1, 2, 1];
    unique(input);
    expect(input).toEqual([1, 2, 1]);
  });
});

describe('groupBy', () => {
  it('groups objects by a string key', () => {
    const items = [
      { type: 'fruit', name: 'apple' },
      { type: 'veggie', name: 'carrot' },
      { type: 'fruit', name: 'banana' },
    ];
    const result = groupBy(items, (i) => i.type);
    expect(result['fruit']).toEqual([
      { type: 'fruit', name: 'apple' },
      { type: 'fruit', name: 'banana' },
    ]);
    expect(result['veggie']).toEqual([{ type: 'veggie', name: 'carrot' }]);
  });

  it('groups numbers by a numeric key', () => {
    expect(groupBy([1, 2, 3, 4, 5], (n) => n % 2)).toEqual({
      0: [2, 4],
      1: [1, 3, 5],
    });
  });

  it('returns an empty object for empty input', () => {
    expect(groupBy([], (x: number) => x)).toEqual({});
  });

  it('puts every item in one group when all keys are equal', () => {
    const result = groupBy(['a', 'b', 'c'], () => 'same');
    expect(result).toEqual({ same: ['a', 'b', 'c'] });
  });

  it('puts each item in its own group when all keys differ', () => {
    const result = groupBy([1, 2, 3], (n) => n);
    expect(result).toEqual({ 1: [1], 2: [2], 3: [3] });
  });

  it('does not mutate the input array', () => {
    const input = [1, 2, 3];
    groupBy(input, (n) => n % 2);
    expect(input).toEqual([1, 2, 3]);
  });
});

describe('partition', () => {
  it('splits numbers into evens and odds', () => {
    const [evens, odds] = partition([1, 2, 3, 4, 5], (n) => n % 2 === 0);
    expect(evens).toEqual([2, 4]);
    expect(odds).toEqual([1, 3, 5]);
  });

  it('returns [[], all] when no items match', () => {
    const [pass, fail] = partition([1, 3, 5], (n) => n % 2 === 0);
    expect(pass).toEqual([]);
    expect(fail).toEqual([1, 3, 5]);
  });

  it('returns [all, []] when all items match', () => {
    const [pass, fail] = partition([2, 4, 6], (n) => n % 2 === 0);
    expect(pass).toEqual([2, 4, 6]);
    expect(fail).toEqual([]);
  });

  it('returns [[], []] for empty input', () => {
    const [pass, fail] = partition([], () => true);
    expect(pass).toEqual([]);
    expect(fail).toEqual([]);
  });

  it('works with string predicates', () => {
    const [long, short] = partition(['hi', 'hello', 'hey', 'howdy'], (s) => s.length > 3);
    expect(long).toEqual(['hello', 'howdy']);
    expect(short).toEqual(['hi', 'hey']);
  });

  it('preserves order within each partition', () => {
    const [pass] = partition([5, 3, 1, 4, 2], (n) => n > 3);
    expect(pass).toEqual([5, 4]);
  });

  it('does not mutate the input array', () => {
    const input = [1, 2, 3];
    partition(input, (n) => n > 1);
    expect(input).toEqual([1, 2, 3]);
  });
});

describe('zip', () => {
  it('pairs two equal-length arrays element-by-element', () => {
    expect(zip([1, 2, 3], ['a', 'b', 'c'])).toEqual([[1, 'a'], [2, 'b'], [3, 'c']]);
  });

  it('stops at the shorter first array', () => {
    expect(zip([1, 2], ['a', 'b', 'c'])).toEqual([[1, 'a'], [2, 'b']]);
  });

  it('stops at the shorter second array', () => {
    expect(zip([1, 2, 3], ['a'])).toEqual([[1, 'a']]);
  });

  it('returns an empty array when the first array is empty', () => {
    expect(zip([], [1, 2, 3])).toEqual([]);
  });

  it('returns an empty array when the second array is empty', () => {
    expect(zip([1, 2, 3], [])).toEqual([]);
  });

  it('returns an empty array when both arrays are empty', () => {
    expect(zip([], [])).toEqual([]);
  });

  it('works with a single-element pair', () => {
    expect(zip([42], [true])).toEqual([[42, true]]);
  });

  it('does not mutate either input array', () => {
    const a = [1, 2, 3];
    const b = ['x', 'y', 'z'];
    zip(a, b);
    expect(a).toEqual([1, 2, 3]);
    expect(b).toEqual(['x', 'y', 'z']);
  });
});
