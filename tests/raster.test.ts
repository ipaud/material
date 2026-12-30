import { describe, expect, it } from 'vitest';
import { BAYER_SIZE, CHARSET_IDS, GLYPH_H, GLYPH_W, bayer8, coverage, glyphRamp } from '@/techniques/raster/cells';
import { assessTechniqueChain } from '@/techniques/chainCompatibility';
import { getTechnique } from '@/techniques/registry';
import { allParams } from '@/techniques/types';
import { PREVIEW_PARAMS } from '@/techniques/preview/previewRenderer';

/** The lookup tables behind Dither and ASCII. */

const matrix = (size: number) =>
  Array.from({ length: size * size }, (_, i) => {
    const rank = bayer8()[Math.floor(i / size) * BAYER_SIZE + (i % size)]!;
    return Math.floor((rank * size * size) / 64);
  });

describe('Bayer matrix', () => {
  it('uses every threshold exactly once at each size the shader derives', () => {
    for (const size of [2, 4, 8]) {
      expect([...matrix(size)].sort((a, b) => a - b)).toEqual([...Array(size * size).keys()]);
    }
  });

  it('is the classic 2×2 and 4×4 pattern', () => {
    expect(matrix(2)).toEqual([0, 2, 3, 1]);
    expect(matrix(4)).toEqual([0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]);
  });
});

describe('glyph ramps', () => {
  it('go from an empty cell to heavier characters, never repeating a weight', () => {
    for (const id of CHARSET_IDS) {
      const weights = glyphRamp(id).map(coverage);
      expect(weights[0], id).toBe(0);
      expect(new Set(weights).size, `${id}: ${weights.join(' ')}`).toBe(weights.length);
    }
  });

  it('stay inside their cell', () => {
    for (const id of CHARSET_IDS)
      for (const glyph of glyphRamp(id)) expect(glyph).toHaveLength(GLYPH_W * GLYPH_H);
  });

  it('are all offered in the Inspector', () => {
    const charset = allParams(getTechnique('ascii')!).find((p) => p.id === 'charset');
    expect(charset?.type === 'select' && charset.options.map((o) => o.value)).toEqual(CHARSET_IDS);
  });
});

it('Dither and ASCII can follow another stateless technique in a chain', () => {
  const stage = (techniqueId: string) => ({ techniqueId, params: {} });
  expect(assessTechniqueChain([stage('mosaic'), stage('dither')]).compatible).toBe(true);
  expect(assessTechniqueChain([stage('flow-displace'), stage('ascii')]).compatible).toBe(true);
});

it('applying a card keeps the default dot size, not the thumbnail one', () => {
  for (const id of ['dither', 'ascii']) expect(PREVIEW_PARAMS[id] ?? {}).not.toHaveProperty('dotSize');
});
