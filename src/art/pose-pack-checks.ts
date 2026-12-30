import type { PosePack } from './pose-pack.js';

/**
 * Checks that every key entry in a pose pack is exactly one visible character.
 *
 * @param posePack - The pose pack to check.
 * @returns A list of mistakes, or an empty list if there are none.
 */
export function checkKeyEntries(posePack: PosePack): string[] {
  const mistakes: string[] = [];

  for (const entry of Object.keys(posePack.key)) {
    if (entry.length !== 1 || /\s/.test(entry)) {
      mistakes.push(
        `Key entry ${JSON.stringify(entry)} must be exactly one visible character, not a space or tab.`,
      );
    }
  }

  return mistakes;
}
