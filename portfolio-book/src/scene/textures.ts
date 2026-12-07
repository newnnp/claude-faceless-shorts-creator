/* Procedural textures, generated once on a canvas (no image downloads). */

function makeNoise(seed: number) {
  const perm = new Uint8Array(512);
  let s = seed >>> 0;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const grad = (h: number) => (h & 255) / 255;
  const fade = (t: number) => t * t * (3 - 2 * t);
  return (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const a = grad(perm[(xi & 255) + perm[yi & 255]]);
    const b = grad(perm[((xi + 1) & 255) + perm[yi & 255]]);
    const c = grad(perm[(xi & 255) + perm[(yi + 1) & 255]]);
    const d = grad(perm[((xi + 1) & 255) + perm[(yi + 1) & 255]]);
    const u = fade(xf);
    const v = fade(yf);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}

/** Dark walnut desk top: long horizontal grain, figure and pores. */
export function woodTexture(w = 1600, h = 1000): string {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  const n1 = makeNoise(11);
  const n2 = makeNoise(29);
  const n3 = makeNoise(53);
  const dark = [14, 9, 6];
  const mid = [46, 29, 18];
  const light = [74, 47, 28];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // warp the y coordinate with low-frequency noise for flowing grain
      const warp = n1(x * 0.0022, y * 0.006) * 60 + n2(x * 0.006, y * 0.02) * 12;
      const g = Math.sin((y + warp) * 0.42) * 0.5 + 0.5; // fine growth lines
      const band = n3(x * 0.0012, (y + warp) * 0.018); // broad figure
      const streak = n1(x * 0.004, (y + warp * 0.5) * 0.32); // long fibres
      const pore = n2(x * 0.35, y * 1.8);
      let t = band * 0.5 + streak * 0.38 + g * 0.12 + (pore > 0.8 ? -0.16 : 0);
      t = Math.max(0, Math.min(1, t));
      const c = t < 0.5 ? mixC(dark, mid, t * 2) : mixC(mid, light, (t - 0.5) * 2);
      const i = (y * w + x) * 4;
      img.data[i] = c[0];
      img.data[i + 1] = c[1];
      img.data[i + 2] = c[2];
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return cv.toDataURL('image/jpeg', 0.86);
}

/** Small tileable paper grain (alpha noise) used as an overlay on pages. */
export function grainTexture(size = 160): string {
  const cv = document.createElement('canvas');
  cv.width = size;
  cv.height = size;
  const ctx = cv.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  let s = 7;
  for (let i = 0; i < size * size; i++) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const v = (s >> 16) & 255;
    img.data[i * 4] = v;
    img.data[i * 4 + 1] = v;
    img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 26;
  }
  ctx.putImageData(img, 0, 0);
  return cv.toDataURL('image/png');
}

function mixC(a: number[], b: number[], t: number) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}
