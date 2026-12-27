/**
 * Every color role a pixel can have. A color palette gives each one a color.
 */
export type ColorRole =
  | 'outline'
  | 'beakOutline'
  | 'body'
  | 'shadow'
  | 'highlight'
  | 'beak'
  | 'eye'
  | 'eyeGlint'
  | 'blush';

/**
 * Says which color role each character in a pose's rows stands for.
 * `null` means that pixel is empty and shows the pane's background.
 */
export type PoseKey = Readonly<Record<string, ColorRole | null>>;

/**
 * A spot in a pose, counted in pixels from the top-left corner.
 * `x` goes across and `y` goes down, both starting at 0.
 */
export type Point = {
  readonly x: number;
  readonly y: number;
};

/**
 * The marked spots every pose has, so code can line things up with the duck.
 */
export type Anchors = {
  readonly eye: Point;
  readonly beak: Point;
  readonly head: Point;
  readonly ground: Point;
};

/**
 * One drawing of Crumbs. Each string in `rows` is one row of pixels, and each
 * character stands for a color role through the pose pack's key.
 */
export type Pose = {
  readonly rows: readonly string[];
  readonly anchors: Anchors;
};

/**
 * The names of the poses a pose pack has. Only `standing` for now.
 */
export type PoseName = 'standing';

/**
 * A group of poses in one art style, all sharing one key.
 */
export type PosePack = {
  readonly key: PoseKey;
  readonly poses: Readonly<Record<PoseName, Pose>>;
};

/**
 * A color written as a hex code, like `#C3CAC8`.
 */
export type HexColor = `#${string}`;

/**
 * A color for every color role, plus the glow halo's color.
 */
export type ColorPalette = Readonly<Record<ColorRole | 'glow', HexColor>>;
