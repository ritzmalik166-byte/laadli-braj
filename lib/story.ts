/*
  The opening scroll, as a camera walking through a world.

  Every layer stands at its own distance `z` from where the walk begins, and
  the camera moves from c = 0 (the grove) to c = 3 (inside the community).
  Nothing dissolves into the next picture: things grow as they come closer and
  leave the frame by passing the eye, the way they do on a real walk.

  A layer is drawn to its Figma box [x, y, width] when the camera is at `at`,
  so scenes 1 and 4 match the design. Boxes are in design pixels (1440 × 900
  and 390 × 844); --s turns those into screen pixels.
*/
type Box = readonly [x: number, y: number, w: number];
type Curve = readonly (readonly [at: number, v: number])[];
export type Mode = "desktop" | "mobile";
type Track = {
  box: Box; at?: number; z: number;
  /** Sideways and downward steps of the camera, as curves of layer pixels. */
  dx?: Curve; dy?: Curve;
  /** Bends the picture like a real passage: its edges rush by, its far end holds still. */
  bend?: Curve;
  /** Mist the layer steps out of. */
  show?: Curve;
  /** Opacity for browsers without WebGL. */
  still?: Curve;
};
type Layer = { id: string; ratio: number; anchor: "top" | "center" | "bottom"; desktop: Track; mobile?: Track; flip?: boolean };

export const LAST = { desktop: 3, mobile: 3 } as const;

/** The point the camera walks towards, in design pixels. */
const EYE = { desktop: [780, 425], mobile: [195, 400] } as const;

/** Krishna fades in on the way to the second scene, and out on the way to the third. */
const DARSHAN: Curve = [[0.5, 0], [0.86, 1], [1.08, 1], [1.42, 0]];

export const layers: Layer[] = [
  {
    id: "sky", ratio: 3 / 2, anchor: "center",
    desktop: { box: [0, -30, 1440], z: 13, bend: [[0, 0], [3, 0.16]] },
    mobile: { box: [-560, -60, 1320], z: 13, bend: [[0, 0], [3, 0.12]] },
  },
  {
    id: "community", ratio: 3 / 2, anchor: "center",
    desktop: { box: [0, 0, 1440], at: 3, z: 5, bend: [[1.5, -0.16], [3, 0]], show: [[1.2, 0], [1.6, 1]], still: [[2.5, 0], [2.9, 1]] },
    mobile: { box: [-385, 0, 1290], at: 3, z: 5, bend: [[1.5, -0.12], [3, 0]], show: [[1.2, 0], [1.6, 1]], still: [[2.5, 0], [2.9, 1]] },
  },
  {
    id: "grove", ratio: 16 / 9, anchor: "center",
    desktop: { box: [-80, 170, 1600], z: 4.1, bend: [[0, 0], [3, 0.5]] },
    mobile: { box: [-335, 262, 1000], z: 4.1, bend: [[0, 0], [3, 0.5]] },
  },
  {
    id: "parrots", ratio: 1, anchor: "top",
    desktop: { box: [1130, 110, 190], at: 2, z: 9, dx: [[0, -1500], [0.5, -900], [1, 20], [3, 0]], dy: [[0, 330], [1, 0]] },
  },
  {
    // The second pair of trees, a gateway in front of the homes: they swing in from the sides as the path turns. Same paintings, facing the other way.
    id: "gate-left", ratio: 2 / 3, anchor: "center", flip: true,
    desktop: { box: [-330, -210, 900], at: 2, z: 3.3, dx: [[1.2, -1150], [1.8, 0]], still: [[0, 0]] },
    mobile: { box: [-300, -40, 560], at: 2, z: 3.3, dx: [[1.2, -620], [1.8, 0]], still: [[0, 0]] },
  },
  {
    id: "gate-right", ratio: 2 / 3, anchor: "center", flip: true,
    desktop: { box: [700, -230, 940], at: 2, z: 3.2, dx: [[1.2, 1150], [1.8, 0]], still: [[0, 0]] },
    mobile: { box: [150, -60, 560], at: 2, z: 3.2, dx: [[1.2, 620], [1.8, 0]], still: [[0, 0]] },
  },
  {
    id: "tree-left", ratio: 2 / 3, anchor: "top",
    desktop: { box: [-70, 30, 660], z: 1.9 },
    mobile: { box: [-190, 56, 420], z: 1.9 },
  },
  {
    id: "tree-right", ratio: 2 / 3, anchor: "top",
    desktop: { box: [850, 40, 660], z: 1.9 },
    mobile: { box: [112, 56, 420], z: 1.9 },
  },
  {
    id: "lotus", ratio: 16 / 9, anchor: "bottom",
    desktop: { box: [-60, 265, 1560], z: 2 },
    mobile: { box: [-300, 286, 1000], z: 2 },
  },
  {
    id: "krishna", ratio: 1, anchor: "center",
    // Drawn in front of the trees and lotuses, so no leaf ever covers him. He appears
    // where he stands, rising a little out of the light, and lifts away into it again.
    desktop: { box: [720, 215, 570], at: 1, z: 2.05, dx: [[0.5, 107], [0.75, 53], [1, 0]], dy: [[0.5, 70], [0.88, 0], [1.08, 0], [1.42, -60]], show: DARSHAN, still: DARSHAN },
    mobile: { box: [0, 262, 390], at: 1, z: 2.05, dy: [[0.5, 50], [0.88, 0], [1.08, 0], [1.42, -44]], show: DARSHAN, still: DARSHAN },
  },
  {
    // The second bank of lotuses: the camera comes down to the water and crosses it.
    id: "lotus-near", ratio: 16 / 9, anchor: "bottom",
    desktop: { box: [-230, 40, 2100], at: 2, z: 3.3, dy: [[1.2, 1700], [2.05, 0]] },
    mobile: { box: [-520, 190, 1440], at: 2, z: 3.3, dy: [[1.2, 1700], [2.05, 0]] },
  },
];

/** The picture a layer is painted with. */
const SAME: Record<string, string> = { "lotus-near": "lotus", "gate-left": "tree-right", "gate-right": "tree-left" };
export const artOf = (id: string) => SAME[id] ?? id;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** The walk slows a little at each scene, so its words can be read, and never stops. */
const settle = (t: number) => mix(t, t * t * (3 - 2 * t), 0.5);
export const cameraAt = (p: number) => { const i = Math.min(2, Math.floor(p)); return i + settle(clamp(p - i)); };

/** Smooth value of a curve of [camera, value] points. */
export function curve(points: Curve | undefined, c: number, none = 0) {
  if (!points) return none;
  if (c <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i++) {
    const [a, va] = points[i - 1], [b, vb] = points[i];
    if (c > b) continue;
    // Monotone cubic: no jolt in speed where two parts of a path meet.
    const slope = (j: number) => (points[j + 1][1] - points[j][1]) / (points[j + 1][0] - points[j][0]);
    const edge = (j: number) => { if (j === 0 || j === points.length - 1) return 0; const m = slope(j - 1), n = slope(j); return m * n <= 0 ? 0 : (2 * m * n) / (m + n); };
    const h = b - a, t = (c - a) / h, t2 = t * t, t3 = t2 * t;
    return va * (2 * t3 - 3 * t2 + 1) + vb * (3 * t2 - 2 * t3) + h * (edge(i - 1) * (t3 - 2 * t2 + t) + edge(i) * (t3 - t2));
  }
  return points[points.length - 1][1];
}

/** How far a layer may grow before it is behind the camera. By then it has left the frame. */
const PASSED = 9;

/** A layer's box when the camera is at c, in design pixels. `near` is its size against its resting size. */
export function boxAt(track: Track, c: number, mode: Mode) {
  const { box: [x, y, w], at = 0, z } = track, [ex, ey] = EYE[mode];
  const near = c < z ? Math.min(PASSED, (z - at) / (z - c)) : PASSED;
  return {
    x: ex + (x + curve(track.dx, c) - ex) * near, y: ey + (y + curve(track.dy, c) - ey) * near, w: w * near,
    near, gone: near >= PASSED, bend: curve(track.bend, c), opacity: near >= PASSED ? 0 : curve(track.show, c, 1),
  };
}

/** The widest a layer's picture is drawn before CSS scales it. */
export const baseWidth = (t: Track) => t.box[2];

/** The same thing as CSS, for the first paint and for browsers without WebGL. */
export function layerAt(track: Track, p: number, mode: Mode) {
  const c = cameraAt(p), b = boxAt(track, track.at === 3 ? 3 : c, mode); // the last scene opens at full size here
  return {
    transform: `translate3d(calc(${b.x.toFixed(2)} * var(--s)), calc(${b.y.toFixed(2)} * var(--s)), 0) scale(${b.near.toFixed(5)})`,
    opacity: b.gone ? 0 : Number(curve(track.still, c, 1).toFixed(3)),
  };
}

const FRAME = { desktop: [1440, 900], mobile: [390, 844] } as const;

/** The scene in screen pixels, for the living scene's canvas. Mirrors app/story.css. */
export function sceneAt(mode: Mode, p: number, W: number, H: number, look: readonly [number, number] = [0, 0]) {
  const [fw, fh] = FRAME[mode], s = Math.max(W / fw, H / fh), c = cameraAt(p), unit = fh * s;
  const eye = [W / 2 + (EYE[mode][0] - fw / 2) * s, (H - fh * s) / 2 + EYE[mode][1] * s] as const;
  const items = layers.flatMap((l) => {
    const track = l[mode];
    if (!track) return [];
    const b = boxAt(track, c, mode);
    const top = l.anchor === "center" ? (H - fh * s) / 2 : l.anchor === "bottom" ? H - fh * s : mode === "mobile" ? Math.min(0, 60 - 56 * s) : 0;
    // Looking around: near things shift more than far ones.
    const shift = Math.min(60, 26 / Math.max(0.35, track.z - c)) * s;
    return [{
      id: l.id, x: W / 2 + (b.x - fw / 2) * s - look[0] * shift, y: top + b.y * s - look[1] * shift * 0.5,
      w: b.w * s, h: (b.w * s) / l.ratio, opacity: b.opacity, near: b.near, bend: b.bend, flip: l.flip,
    }];
  });
  return { items, camera: c, eye, unit };
}

/** Story copy fades out well before its neighbour fades in. */
export function copyAt(scene: number, p: number) {
  const d = p - scene;
  return { opacity: Number(clamp((0.42 - Math.abs(d)) / 0.2).toFixed(3)), shift: Number((-d * 70).toFixed(1)), near: Number((1 + d * 0.16).toFixed(4)) };
}

