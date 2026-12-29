import type { ColorRole, Pose, PoseKey } from './pose-pack.js';

/**
 * A pose turned into pixels: one list per row, where each pixel is a color
 * role, or `null` for an empty pixel.
 */
export type PoseGrid = readonly (readonly (ColorRole | null)[])[];

/**
 * Converts a pose's rows into a grid of color roles, using the pose pack's key.
 * Throws an error naming the row and column of any character not in the key.
 */
export function poseToGrid(pose: Pose, key: PoseKey): PoseGrid {
  return pose.rows.map((row, y) =>
    [...row].map((character, x) => {
      if (!Object.hasOwn(key, character)) {
        throw new Error(`"${character}" at row ${y}, column ${x} is not in the key`);
      }
      return key[character];
    }),
  );
}
