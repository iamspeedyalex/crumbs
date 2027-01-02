import { describe, expect, it } from 'vitest';
import type { Anchors, PoseKey, PosePack } from './pose-pack.js';
import { checkKeyEntries, checkRowCharacters } from './pose-pack-checks.js';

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

/** Builds a small pose pack with the given key and rows, for testing the checks. */
function makePosePack(testKey: PoseKey, rows: readonly string[] = ['.O.', 'OBO']): PosePack {
  return {
    key: testKey,
    poses: {
      standing: { rows, anchors },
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
      'Key entry " " is not allowed. Use one letter, digit or symbol from a US keyboard.',
    ]);
  });

  it('reports a tab', () => {
    expect(checkKeyEntries(makePosePack({ ...key, '\t': 'body' }))).toHaveLength(1);
  });

  it('reports every mistake, not just the first', () => {
    expect(checkKeyEntries(makePosePack({ ...key, ab: 'body', ' ': 'body' }))).toHaveLength(2);
  });

  it('allows a plain keyboard symbol', () => {
    expect(checkKeyEntries(makePosePack({ ...key, '#': 'body' }))).toEqual([]);
  });

  it('reports a letter with an accent', () => {
    expect(checkKeyEntries(makePosePack({ ...key, '\u00E9': 'body' }))).toEqual([
      'Key entry "\u00E9" is not allowed. Use one letter, digit or symbol from a US keyboard.',
    ]);
  });

  it('reports a Greek letter that looks like an English one', () => {
    expect(checkKeyEntries(makePosePack({ ...key, '\u039F': 'body' }))).toHaveLength(1);
  });

  it('reports an invisible character', () => {
    expect(checkKeyEntries(makePosePack({ ...key, '\u200B': 'body' }))).toHaveLength(1);
  });

  it('reports a wide letter', () => {
    expect(checkKeyEntries(makePosePack({ ...key, '\uFF21': 'body' }))).toHaveLength(1);
  });
});

describe('checkRowCharacters', () => {
  it('finds no mistakes when every character is in the key', () => {
    expect(checkRowCharacters(makePosePack(key))).toEqual([]);
  });

  it('reports a character that is not in the key, with where it is', () => {
    expect(checkRowCharacters(makePosePack(key, ['.O.', 'OQO']))).toEqual([
      'Pose "standing" at x 1, y 1: "Q" is not in the key. Add it to the key or fix the drawing.',
    ]);
  });

  it('reports a number that is not in the key', () => {
    expect(checkRowCharacters(makePosePack(key, ['.0.', 'OBO']))).toEqual([
      'Pose "standing" at x 1, y 0: "0" is not in the key. Add it to the key or fix the drawing.',
    ]);
  });

  it('reports a lowercase letter when the key only has the uppercase one', () => {
    expect(checkRowCharacters(makePosePack(key, ['.O.', 'ObO']))).toEqual([
      'Pose "standing" at x 1, y 1: "b" is not in the key. Add it to the key or fix the drawing.',
    ]);
  });

  it('reports a space in a row', () => {
    expect(checkRowCharacters(makePosePack(key, ['.O.', 'O O']))).toHaveLength(1);
  });

  it('reports every mistake, not just the first', () => {
    expect(checkRowCharacters(makePosePack(key, ['QO.', 'OBZ']))).toHaveLength(2);
  });

  it('reports each bad character in one row, with its own x', () => {
    expect(checkRowCharacters(makePosePack(key, ['Q.Z', 'OBO']))).toEqual([
      'Pose "standing" at x 0, y 0: "Q" is not in the key. Add it to the key or fix the drawing.',
      'Pose "standing" at x 2, y 0: "Z" is not in the key. Add it to the key or fix the drawing.',
    ]);
  });

  it('reports bad characters in different rows, with the right x and y', () => {
    const posePack: PosePack = {
      key,
      poses: {
        standing: {
          rows: ['..O..', '.OQO.', '.OBO.', 'OBBBZ', '.OBO.', 'KO.O.'],
          anchors,
        },
      },
    };
    expect(checkRowCharacters(posePack)).toEqual([
      'Pose "standing" at x 2, y 1: "Q" is not in the key. Add it to the key or fix the drawing.',
      'Pose "standing" at x 4, y 3: "Z" is not in the key. Add it to the key or fix the drawing.',
      'Pose "standing" at x 0, y 5: "K" is not in the key. Add it to the key or fix the drawing.',
    ]);
  });
});
