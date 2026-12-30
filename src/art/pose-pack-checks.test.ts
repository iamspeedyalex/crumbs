import { describe, expect, it } from 'vitest';
import type { Anchors, PoseKey, PosePack } from './pose-pack.js';
import { checkKeyEntries } from './pose-pack-checks.js';

const key: PoseKey = {
  '.': null,
  O: 'outline',
  B: 'body',
};

const anchors: Anchors = {
  eye: { x: 1, y: 0 },
  beak: { x: 2, y: 0 },
  head: { x: 1, y: 0 },
  ground: { x: 1, y: 1 },
};

/** Builds a small pose pack with the given key, for testing the checks. */
function makePosePack(testKey: PoseKey): PosePack {
  return {
    key: testKey,
    poses: {
      standing: { rows: ['.O.', 'OBO'], anchors },
    },
  };
}

describe('checkKeyEntries', () => {
  it('finds no mistakes in a correct key', () => {
    expect(checkKeyEntries(makePosePack(key))).toEqual([]);
  });

  it('reports an entry with more than one character', () => {
    expect(checkKeyEntries(makePosePack({ ...key, ab: 'body' }))).toHaveLength(1);
  });

  it('reports an empty entry', () => {
    expect(checkKeyEntries(makePosePack({ ...key, '': 'body' }))).toHaveLength(1);
  });

  it('reports a space with a message saying what to do', () => {
    expect(checkKeyEntries(makePosePack({ ...key, ' ': 'body' }))).toEqual([
      'Key entry " " must be exactly one visible character, not a space or tab.',
    ]);
  });

  it('reports a tab', () => {
    expect(checkKeyEntries(makePosePack({ ...key, '\t': 'body' }))).toHaveLength(1);
  });

  it('reports every mistake, not just the first', () => {
    expect(checkKeyEntries(makePosePack({ ...key, ab: 'body', ' ': 'body' }))).toHaveLength(2);
  });
});
