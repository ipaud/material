import type { ParamDef, ParamSection, TechniqueDefinition } from '../types';
import { INKS } from './cells';
import { RasterRenderer } from './RasterRenderer';

const inkOptions = Object.keys(INKS).map((id) => ({
  value: id,
  label: id[0]!.toUpperCase() + id.slice(1),
}));

const inks = (light: string, dark: string): ParamSection => ({
  label: 'Inks',
  params: [
    { type: 'select', id: 'light', label: 'Light', options: [{ value: 'source', label: 'From Source' }, ...inkOptions], default: light, explore: { randomizable: true, weight: 0.5 } },
    { type: 'select', id: 'dark', label: 'Dark', options: [{ value: 'none', label: 'Transparent' }, ...inkOptions], default: dark, explore: { randomizable: false } },
  ],
});

const sampling: ParamDef[] = [
  { type: 'number', id: 'contrast', label: 'Contrast', min: 0, max: 4, step: 0.01, default: 1, modulatable: true, explore: { randomizable: true, min: 0.8, max: 1.8 } },
  { type: 'number', id: 'gamma', label: 'Gamma', min: 0.1, max: 4, step: 0.01, default: 1, modulatable: true, explore: { randomizable: true, min: 0.8, max: 1.8, coverage: 'up' } },
  { type: 'boolean', id: 'invert', label: 'Invert', default: false, explore: { randomizable: true, weight: 0.3 } },
];

/** Dither and ASCII: the image rebuilt from two inks and a fixed pattern. */
export const rasterDefinitions: TechniqueDefinition[] = [
  {
    id: 'dither',
    name: 'Dither',
    category: 'image',
    chainBehavior: 'stateless',
    description: 'Ordered (Bayer) dithering: two inks and a fixed threshold grid stand in for every grey.',
    sections: [
      {
        label: 'Pattern',
        params: [
          { type: 'number', id: 'dotSize', label: 'Dot Size', min: 1, max: 32, step: 1, default: 4, unit: 'px', modulatable: true, explore: { randomizable: true, min: 2, max: 12 } },
          {
            type: 'select',
            id: 'matrix',
            label: 'Matrix',
            options: [
              { value: '2', label: '2 × 2' },
              { value: '4', label: '4 × 4' },
              { value: '8', label: '8 × 8' },
            ],
            default: '4',
            explore: { randomizable: true, weight: 0.6 },
          },
          { type: 'number', id: 'levels', label: 'Levels', min: 2, max: 8, step: 1, default: 2, modulatable: true, explore: { randomizable: true, min: 2, max: 5 } },
          { type: 'number', id: 'spread', label: 'Spread', min: 0, max: 1, step: 0.01, default: 1, modulatable: true, explore: { randomizable: true, min: 0.5, max: 1 } },
        ],
      },
      { label: 'Sampling', params: sampling },
      inks('white', 'black'),
    ],
    createRenderer: () => new RasterRenderer('dither'),
  },
  {
    id: 'ascii',
    name: 'ASCII',
    category: 'image',
    chainBehavior: 'stateless',
    description: 'Rewrites the image as text: each cell takes the character whose weight matches its brightness.',
    sections: [
      {
        label: 'Characters',
        params: [
          { type: 'number', id: 'dotSize', label: 'Dot Size', min: 1, max: 16, step: 1, default: 2, unit: 'px', modulatable: true, explore: { randomizable: true, min: 1, max: 5 } },
          {
            type: 'select',
            id: 'charset',
            label: 'Characters',
            options: [
              { value: 'classic', label: 'Classic  .:-=+*#%@' },
              { value: 'blocks', label: 'Blocks' },
              { value: 'lines', label: 'Lines' },
              { value: 'digits', label: 'Digits' },
            ],
            default: 'classic',
            explore: { randomizable: true, weight: 0.6 },
          },
        ],
      },
      { label: 'Sampling', params: sampling },
      inks('white', 'black'),
    ],
    createRenderer: () => new RasterRenderer('ascii'),
  },
];
