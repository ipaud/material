/**
 * The two lookup tables of the raster techniques, as plain data: the Bayer
 * threshold matrix and the ASCII glyph ramps. Glyphs are bitmaps, not a font:
 * they load synchronously, so the first exported frame already has them.
 */

export const BAYER_SIZE = 8;

/** 8×8 ordered-dither ranks, 0..63. The 4×4 and 2×2 matrices are its top bits. */
export function bayer8(): Uint8Array {
  const rank = (x: number, y: number, size: number): number => {
    if (size === 1) return 0;
    const half = size / 2;
    const quadrant = [0, 2, 3, 1][(y >= half ? 2 : 0) + (x >= half ? 1 : 0)]!;
    return 4 * rank(x % half, y % half, half) + quadrant;
  };
  return Uint8Array.from({ length: BAYER_SIZE * BAYER_SIZE }, (_, i) =>
    rank(i % BAYER_SIZE, Math.floor(i / BAYER_SIZE), BAYER_SIZE));
}

export const GLYPH_W = 6;
export const GLYPH_H = 8;

/** Rows top to bottom; missing columns and rows are the gap between characters. */
const CHARSETS = {
  classic: [
    '',
    '...../...../...../...../...../..#../.....',
    '...../..#../...../...../...../..#../.....',
    '...../...../...../.###./...../...../.....',
    '...../...../.###./...../.###./...../.....',
    '...../..#../..#../#####/..#../..#../.....',
    '...../#.#.#/.###./#####/.###./#.#.#/.....',
    '.#.#./.#.#./#####/.#.#./#####/.#.#./.#.#.',
    '##..#/##.##/..##./.###./.##../##.##/#..##',
    '.###./#...#/#.###/#.###/#.###/#..../.####',
  ],
  blocks: [
    '',
    '#...#./....../..#.../....../#...#./....../..#.../......',
    '#.#.#./.#.#.#/#.#.#./.#.#.#/#.#.#./.#.#.#/#.#.#./.#.#.#',
    '.###.#/######/##.###/######/.###.#/######/##.###/######',
    '######/######/######/######/######/######/######/######',
  ],
  lines: [
    '',
    '...../...../...../.##../...../...../.....',
    '...../...../...../#####/...../...../.....',
    '....#/...#./...#./..#../.#../.#.../#....',
    '..#../..#../..#../#####/..#../..#../..#..',
    '#...#/.#.#./.#.#./#####/.#.#./.#.#./#...#',
    '#.#.#/#.#.#/#####/#.#.#/#####/#.#.#/#.#.#',
  ],
  digits: [
    '',
    '..#../.##../..#../..#../..#../..#../.###.',
    '#####/....#/...#./..#../..#../.#.../.#...',
    '####./....#/...#./.###./....#/#...#/.###.',
    '.###./#...#/#..##/#.#.#/##..#/#...#/.###.',
    '.###./#...#/#...#/.###./#...#/#...#/.###.',
  ],
} as const;

export type Charset = keyof typeof CHARSETS;
export const CHARSET_IDS = Object.keys(CHARSETS) as Charset[];

const bitmap = (rows: string): Uint8Array => {
  const out = new Uint8Array(GLYPH_W * GLYPH_H);
  rows.split('/').forEach((row, y) => {
    [...row].forEach((dot, x) => {
      if (dot === '#') out[y * GLYPH_W + x] = 1;
    });
  });
  return out;
};

export const coverage = (glyph: Uint8Array): number => glyph.reduce((sum, dot) => sum + dot, 0);

/** Glyphs from emptiest to fullest, so brightness can index them directly. */
export function glyphRamp(charset: Charset): Uint8Array[] {
  return CHARSETS[charset].map(bitmap).sort((a, b) => coverage(a) - coverage(b));
}

/** Ink colours, sRGB. MATERIAL has no colour parameter type, so inks are a list. */
export const INKS = {
  black: '#0b0b0c',
  white: '#f7f5ef',
  paper: '#e9dfc8',
  red: '#e6392f',
  orange: '#ff7a1a',
  yellow: '#fdc306',
  green: '#1f8a4c',
  phosphor: '#5dff8f',
  lime: '#c4cf6a',
  olive: '#23381f',
  blue: '#2347d9',
  pink: '#ff6fae',
} as const;
