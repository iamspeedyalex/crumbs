import { describe, expect, it } from 'vitest';
import type { Anchors, PoseKey } from './pose-pack.js';
import { poseToGrid } from './pose-grid.js';

const key: PoseKey = {
  '.': null,
  O: 'outline',
  B: 'body',
};

// The converter ignores anchors, but every pose must have them. TS won't accept a pose without them.
const anchors: Anchors = {
  eye: { x: 1, y: 0 },
  beak: { x: 2, y: 0 },
  head: { x: 1, y: 0 },
  ground: { x: 1, y: 1 },
};

describe('poseToGrid', () => {
  it('turns each character into its color role', () => {
    const grid = poseToGrid({ rows: ['.O.', 'OBO'], anchors }, key);

    expect(grid).toEqual([
      [null, 'outline', null],
      ['outline', 'body', 'outline'],
    ]);
  });

  it('throws an error naming the row and column of an unknown character', () => {
    expect(() => poseToGrid({ rows: ['.O.', 'OXO'], anchors }, key)).toThrow(
      '"X" at row 1, column 1 is not in the key',
    );
  });
});
