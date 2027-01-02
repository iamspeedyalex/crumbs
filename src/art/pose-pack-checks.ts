import type { PosePack } from './pose-pack.js';

/**
 * Checks that every key entry in a pose pack is one plain keyboard character: a letter, digit or symbol.
 *
 * @param posePack - The pose pack to check.
 * @returns A list of mistakes, or an empty list if there are none.
 */
export function checkKeyEntries(posePack: PosePack): string[] {
  const mistakes: string[] = [];

  for (const entry of Object.keys(posePack.key)) {
    if (!/^[!-~]$/.test(entry)) {
      mistakes.push(
        `Key entry ${JSON.stringify(entry)} is not allowed. Use one letter, digit or symbol from a US keyboard.`,
      );
    }
  }

  return mistakes;
}

/**
 * Checks that every character in every pose's rows is in the pose pack's key.
 *
 * @param posePack - The pose pack to check.
 * @returns A list of mistakes, or an empty list if there are none.
 */
export function checkRowCharacters(posePack: PosePack): string[] {
  const mistakes: string[] = [];

  for (const [poseName, pose] of Object.entries(posePack.poses)) {
    pose.rows.forEach((row, y) => {
      [...row].forEach((character, x) => {
        if (!Object.hasOwn(posePack.key, character)) {
          mistakes.push(
            `Pose "${poseName}" at x ${x}, y ${y}: ${JSON.stringify(character)} is not in the key. Add it to the key or fix the drawing.`,
          );
        }
      });
    });
  }

  return mistakes;
}
