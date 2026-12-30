import * as THREE from 'three';
import type { ParamRecord } from '@shared/schemas/project';
import type { TechniqueContext, TechniqueRenderer } from '../types';
import { GLSL_ADJUST, GLSL_LUMINANCE, GLSL_SRGB_OETF } from '@/rendering/shaders/chunks';
import { BAYER_SIZE, CHARSET_IDS, GLYPH_H, GLYPH_W, INKS, bayer8, glyphRamp, type Charset } from './cells';

/**
 * Single-pass, stateless renderer for Dither and ASCII. Both cut the frame
 * into cells of whole composition pixels, average the source in each cell and
 * answer with one of two inks through a small lookup texture.
 */

const VERTEX = /* glsl */ `
uniform vec2 uComp;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * uComp, 0.0, 1.0);
}
`;

const FRAGMENT = /* glsl */ `
precision highp float;
${GLSL_LUMINANCE}
${GLSL_ADJUST}
${GLSL_SRGB_OETF}
uniform sampler2D uSource;
uniform sampler2D uTable;   // Bayer ranks, or one row of glyphs per charset
uniform vec2 uComp;
uniform float uSize;        // composition pixels per dot
uniform float uMatrix;      // 2, 4 or 8
uniform float uLevels;
uniform float uSpread;
uniform float uCharset;
uniform float uGlyphs;
uniform float uContrast;
uniform float uGamma;
uniform float uInvert;
uniform vec3 uLight;
uniform vec3 uDark;
uniform float uLightFromSource;
uniform float uDarkAlpha;
in vec2 vUv;
out vec4 fragColor;

// 4x4 taps, so a small bright detail dims its cell instead of flickering in it.
vec3 cellColor(vec2 origin, vec2 size) {
  vec3 sum = vec3(0.0);
  for (int y = 0; y < 4; y++) {
    for (int x = 0; x < 4; x++) {
      vec2 p = min(origin + (vec2(x, y) + 0.5) * size * 0.25, uComp - 0.5) / uComp;
      sum += texture(uSource, vec2(p.x, 1.0 - p.y)).rgb;
    }
  }
  return sum / 16.0;
}

// Contrast and gamma act on what the eye sees, so on the encoded value.
float tone(float linear) {
  return adjustSample(srgbOetf(vec3(linear)).r, uContrast, uGamma, uInvert);
}

void main() {
  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uComp;   // top-left origin
  vec2 dotPos = floor(px / uSize);

#ifdef VARIANT_DITHER
  vec3 src = cellColor(dotPos * uSize, vec2(uSize));
  float rank = floor(texelFetch(uTable, ivec2(mod(dotPos, uMatrix)), 0).r * 255.0 + 0.5);
  float ranks = uMatrix * uMatrix;
  float limit = mix(0.5, (floor(rank * ranks / 64.0) + 0.5) / ranks, uSpread);
  // Back to linear before the threshold: dots mix as light, so the average
  // brightness of the pattern then matches the source.
  vec3 value = uLightFromSource > 0.5
    ? vec3(tone(src.r), tone(src.g), tone(src.b))
    : vec3(tone(matLuminance(src)));
  value = pow(value, vec3(2.2));
  float steps = uLevels - 1.0;
  vec3 amount = floor(value * steps + limit) / steps;
  vec3 light = uLight;
#else
  vec2 grid = vec2(${GLYPH_W}.0, ${GLYPH_H}.0);
  vec2 cell = floor(dotPos / grid);
  vec3 src = cellColor(cell * grid * uSize, grid * uSize);
  float glyph = min(floor(tone(matLuminance(src)) * uGlyphs), uGlyphs - 1.0);
  vec2 texel = mod(dotPos, grid) + vec2(glyph, uCharset) * grid;
  vec3 amount = vec3(step(0.5, texelFetch(uTable, ivec2(texel), 0).r));
  vec3 light = mix(uLight, src, uLightFromSource);
#endif

  float ink = max(amount.r, max(amount.g, amount.b));
  float alpha = max(ink, uDarkAlpha);
  // Without a dark ink the colour must not carry black into the edges.
  vec3 over = uDarkAlpha > 0.5 ? mix(uDark, light, amount) : light * amount / max(ink, 0.0001);
  fragColor = vec4(over, alpha);
}
`;

const BYTE = 255;

function bayerTable(): THREE.DataTexture {
  return table(bayer8(), BAYER_SIZE, BAYER_SIZE);
}

function glyphTable(): THREE.DataTexture {
  const ramps = CHARSET_IDS.map(glyphRamp);
  const width = Math.max(...ramps.map((r) => r.length)) * GLYPH_W;
  const data = new Uint8Array(width * ramps.length * GLYPH_H);
  ramps.forEach((ramp, row) =>
    ramp.forEach((glyph, column) =>
      glyph.forEach((dot, i) => {
        const x = column * GLYPH_W + (i % GLYPH_W);
        const y = row * GLYPH_H + Math.floor(i / GLYPH_W);
        data[y * width + x] = dot * BYTE;
      })));
  return table(data, width, ramps.length * GLYPH_H);
}

function table(data: Uint8Array, width: number, height: number): THREE.DataTexture {
  const texture = new THREE.DataTexture(new Uint8Array(data), width, height, THREE.RedFormat, THREE.UnsignedByteType);
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  return texture;
}

const num = (value: unknown, fallback: number): number =>
  typeof value === 'number' && Number.isFinite(value) ? value : fallback;

const inkOf = (value: unknown, fallback: keyof typeof INKS): string =>
  INKS[value as keyof typeof INKS] ?? INKS[fallback];

export class RasterRenderer implements TechniqueRenderer {
  readonly object3d: THREE.Mesh;
  private readonly shader: THREE.ShaderMaterial;
  private readonly lookup: THREE.DataTexture;

  constructor(variant: 'dither' | 'ascii') {
    this.lookup = variant === 'dither' ? bayerTable() : glyphTable();
    this.shader = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      defines: variant === 'dither' ? { VARIANT_DITHER: '1' } : {},
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uSource: { value: null },
        uTable: { value: this.lookup },
        uComp: { value: new THREE.Vector2(1920, 1080) },
        uSize: { value: 4 },
        uMatrix: { value: 8 },
        uLevels: { value: 2 },
        uSpread: { value: 1 },
        uCharset: { value: 0 },
        uGlyphs: { value: 1 },
        uContrast: { value: 1 },
        uGamma: { value: 1 },
        uInvert: { value: 0 },
        uLight: { value: new THREE.Color() },
        uDark: { value: new THREE.Color() },
        uLightFromSource: { value: 0 },
        uDarkAlpha: { value: 1 },
      },
    });
    this.object3d = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.shader);
  }

  update(params: ParamRecord, ctx: TechniqueContext): void {
    const u = this.shader.uniforms;
    const charset = Math.max(CHARSET_IDS.indexOf(params.charset as Charset), 0);
    u.uSource!.value = ctx.sourceTexture;
    (u.uComp!.value as THREE.Vector2).set(ctx.compWidth, ctx.compHeight);
    // Modulation lands between integers; half a pixel would smear the pattern.
    u.uSize!.value = Math.max(Math.round(num(params.dotSize, 2)), 1);
    u.uMatrix!.value = num(Number(params.matrix), BAYER_SIZE);
    u.uLevels!.value = Math.max(Math.round(num(params.levels, 2)), 2);
    u.uSpread!.value = num(params.spread, 1);
    u.uCharset!.value = charset;
    u.uGlyphs!.value = glyphCounts[charset]!;
    u.uContrast!.value = num(params.contrast, 1);
    u.uGamma!.value = num(params.gamma, 1);
    u.uInvert!.value = params.invert === true ? 1 : 0;
    (u.uLight!.value as THREE.Color).set(inkOf(params.light, 'white'));
    (u.uDark!.value as THREE.Color).set(inkOf(params.dark, 'black'));
    u.uLightFromSource!.value = params.light === 'source' ? 1 : 0;
    u.uDarkAlpha!.value = params.dark === 'none' ? 0 : 1;
    this.object3d.visible = ctx.sourceTexture !== null;
  }

  dispose(): void {
    this.lookup.dispose();
    this.shader.dispose();
    this.object3d.geometry.dispose();
  }
}

const glyphCounts = CHARSET_IDS.map((id) => glyphRamp(id).length);
