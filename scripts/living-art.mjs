// Prepares the creature artwork for the living scene (lib/living.ts).
//   npm run living
// 1. Trims the gold cut-out outline from Krishna and the parrots.
// 2. Separates the five parrots into an atlas, so each can fly on its own.
// 3. Builds light maps: R,G = surface direction, B = gold and jewels.
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const raw = async (img) => { const { data, info } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { data, W: info.width, H: info.height }; };
const pic = ({ data, W, H }) => sharp(data, { raw: { width: W, height: H, channels: 4 } });
const blur = (buf, W, H, s) => sharp(buf, { raw: { width: W, height: H, channels: 1 } }).blur(s).extractChannel(0).raw().toBuffer();

async function trim(img, sigma, keep = [0, 0, 0, 0]) {
  const { data, W, H } = img, a = Buffer.alloc(W * H);
  for (let i = 0; i < a.length; i++) a[i] = data[i * 4 + 3];
  const b = await blur(a, W, H, sigma);
  // `keep` protects fine detail, such as the peacock's crest, from the trim.
  const kept = (i) => { const x = (i % W) / W, y = Math.floor(i / W) / H; return x > keep[0] && y > keep[1] && x < keep[2] && y < keep[3]; };
  for (let i = 0; i < a.length; i++) if (!kept(i)) data[i * 4 + 3] = Math.min(a[i], 255 * clamp((b[i] / 255 - 0.7) / 0.24));
  return img;
}

const warmth = (r, g, b) => clamp((r - b - 50) / 90) * clamp(1 - Math.abs(g / (r + 1) - 0.74) * 4);

/** Real feathers have soft edges: melt the drawn gold lines into the plumage around them. */
async function softenLines(img) {
  const { data, W, H } = img, N = W * H, w = Buffer.alloc(N), ch = [0, 1, 2].map(() => Buffer.alloc(N));
  for (let i = 0; i < N; i++) {
    const [r, g, b, a] = data.subarray(i * 4, i * 4 + 4);
    const keep = a > 40 && !(r > 105 && r > g * 0.93 && g > 75) ? 1 : 0;
    w[i] = 255 * keep; ch[0][i] = r * keep; ch[1][i] = g * keep; ch[2][i] = b * keep;
  }
  const [bw, ...bc] = await Promise.all([w, ...ch].map((c) => blur(c, W, H, 3.2)));
  for (let i = 0; i < N; i++) if (!w[i] && data[i * 4 + 3] > 10 && bw[i] > 60) for (let k = 0; k < 3; k++) data[i * 4 + k] = data[i * 4 + k] * 0.22 + clamp((bc[k][i] / bw[i]) * 255 * 1.06, 0, 255) * 0.78;
  return img;
}

async function lightMap(img, out, size) {
  const { data, W, H } = await raw(pic(img).resize({ width: size })), N = W * H;
  const grey = Buffer.alloc(N), alpha = Buffer.alloc(N), gold = Buffer.alloc(N);
  for (let i = 0; i < N; i++) {
    const [r, g, b, a] = data.subarray(i * 4, i * 4 + 4);
    alpha[i] = a; grey[i] = ((0.3 * r + 0.59 * g + 0.11 * b) * a) / 255; gold[i] = 255 * warmth(r, g, b) * (a / 255);
  }
  const k = size / 768;
  const [v1, v2, v3, d1, d2] = await Promise.all([blur(alpha, W, H, 5 * k), blur(alpha, W, H, 14 * k), blur(alpha, W, H, 36 * k), blur(grey, W, H, 1.2), blur(grey, W, H, 6 * k)]);
  const h = new Float32Array(N);
  for (let i = 0; i < N; i++) h[i] = v1[i] * 0.05 + v2[i] * 0.16 + v3[i] * 0.45 + d1[i] * 0.045 + d2[i] * 0.15;
  const o = Buffer.alloc(N * 3);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const nx = 0.42 * (h[y * W + Math.max(0, x - 1)] - h[y * W + Math.min(W - 1, x + 1)]), ny = 0.42 * (h[Math.max(0, y - 1) * W + x] - h[Math.min(H - 1, y + 1) * W + x]);
    const l = Math.hypot(nx, ny, 1);
    o[i * 3] = 128 + (nx / l) * 127; o[i * 3 + 1] = 128 + (ny / l) * 127; o[i * 3 + 2] = gold[i];
  }
  await sharp(o, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: 88 }).toFile(`public/art/${out}-light.webp`);
}

async function birds() {
  const img = await softenLines(await trim(await raw(sharp("assets-src/parrots.png")), 1.7));
  const { data, W, H } = img, label = new Int32Array(W * H), found = [];
  for (let s = 0; s < label.length; s++) {
    if (label[s] || data[s * 4 + 3] < 24) continue;
    const id = found.length + 1, stack = [s], b = { id, x0: W, y0: H, x1: 0, y1: 0, n: 0 };
    label[s] = id;
    while (stack.length) {
      const i = stack.pop(), x = i % W, y = (i / W) | 0;
      b.n++; b.x0 = Math.min(b.x0, x); b.x1 = Math.max(b.x1, x); b.y0 = Math.min(b.y0, y); b.y1 = Math.max(b.y1, y);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const X = x + dx, Y = y + dy, j = Y * W + X;
        if (X >= 0 && Y >= 0 && X < W && Y < H && !label[j] && data[j * 4 + 3] >= 24) { label[j] = id; stack.push(j); }
      }
    }
    found.push(b);
  }
  const five = found.filter((b) => b.n > 4000).sort((a, b) => a.y0 - b.y0);
  if (five.length !== 5) throw new Error(`expected 5 parrots, found ${five.length}`);
  const AW = 1024, pad = 12, places = []; let x = pad, y = pad, row = 0;
  for (const b of five) {
    const w = b.x1 - b.x0 + 1, h = b.y1 - b.y0 + 1;
    if (x + w + pad > AW) { x = pad; y += row + pad; row = 0; }
    places.push({ ...b, w, h, ax: x, ay: y }); x += w + pad; row = Math.max(row, h);
  }
  const AH = y + row + pad, atlas = Buffer.alloc(AW * AH * 4);
  for (const b of places) for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) {
    const s = (b.y0 + j) * W + b.x0 + i;
    if (label[s] === b.id) data.copy(atlas, ((b.ay + j) * AW + b.ax + i) * 4, s * 4, s * 4 + 4);
  }
  const out = { data: atlas, W: AW, H: AH };
  await Promise.all([pic(out).webp({ quality: 88, alphaQuality: 95 }).toFile("public/art/birds.webp"), lightMap(out, "birds", 768),
    writeFile("lib/birds.json", JSON.stringify(places.map((b) => ({ art: [b.x0 / W, b.y0 / H, b.w / W, b.h / H], atlas: [b.ax / AW, b.ay / AH, b.w / AW, b.h / AH] })), null, 1) + "\n")]);
}

async function layer(name, size, sigma, keep) {
  const img = await raw(sharp(`assets-src/${name}.png`));
  if (sigma) { await trim(img, sigma, keep); await pic(img).webp({ quality: 88, alphaQuality: 95 }).toFile(`public/art/${name}.webp`); }
  await lightMap(img, name, size);
}
await Promise.all([birds(), layer("krishna", 768, 1.7, [0.25, 0.565, 0.32, 0.6]), layer("tree-left", 640), layer("tree-right", 640), layer("lotus", 960)]);
console.log("living art ready");

/*
  The community without its sky, so the homes can stand in the distance and be
  walked up to. White = homes, trees and garden; black = open sky. Sky is found
  by flooding down from the top edge through colours that change only gently.
*/
{
  const { data, info } = await sharp("assets-src/community.png").resize({ width: 1152 }).removeAlpha().blur(0.8).raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info, sky = new Uint8Array(W * H), stack = [];
  // The painted sky's own colour, row by row: the median of its bright, open middle.
  const row = Array.from({ length: H }, (_, y) => [0, 1, 2].map((k) => {
    const v = []; for (let x = Math.round(W * 0.42); x < W * 0.52; x++) v.push(data[(Math.min(y, Math.round(H * 0.31)) * W + x) * 3 + k]);
    return v.sort((a, b) => a - b)[v.length >> 1];
  }));
  const open = (x, y) => {
    const i = (y * W + x) * 3, [r, g, b] = [data[i], data[i + 1], data[i + 2]], s = row[y];
    return y < H * 0.4 && r > 128 && Math.hypot(r - s[0], g - s[1], b - s[2]) < 74 && r - g < 90;
  };
  for (let x = 0; x < W; x++) stack.push([x, 0]);
  while (stack.length) {
    const [x, y] = stack.pop();
    if (x < 0 || y < 0 || x >= W || y >= H || sky[y * W + x] || !open(x, y)) continue;
    sky[y * W + x] = 1; stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  // The far temples stand in painted mist: let them thin out softly instead of cutting them.
  const ease = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const m = Buffer.from(sky.map((v, i) => {
    const x = (i % W) / W, y = Math.floor(i / W) / H, far = ease(0.51, 0.55, x) * (1 - ease(0.78, 0.82, x));
    return (v ? 0 : 255) * (1 - far * (1 - ease(0.38, 0.45, y)));
  }));
  await sharp(m, { raw: { width: W, height: H, channels: 1 } }).median(5).blur(1).webp({ quality: 88 }).toFile("public/art/community-light.webp");
}
