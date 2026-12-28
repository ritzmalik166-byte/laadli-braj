/*
  The living scene.

  Draws the painted layers on one WebGL canvas so they can be lit and moved:
  the sun in the painting lights every figure, gold and jewels catch it, and
  the creatures breathe, turn, flap and sway. Nothing is added to the artwork;
  every pixel comes from the files in /public/art (see scripts/living-art.mjs).
*/
import birds from "./birds.json";
import { artOf } from "./story";

export type Item = { id: string; x: number; y: number; w: number; h: number; opacity: number; near?: number; bend?: number; flip?: boolean };
export type Mood = {
  /** Sun position in screen pixels. */
  sun: [number, number];
  /** 0 to 1: how strongly the light glows. */
  glow: number;
  /** -1 to 1: wind made by scrolling. */
  wind: number;
  /** The opening walk only. */
  walk?: {
    /** Where the camera is, 0 to 3. */
    camera: number;
    /** The point it walks towards, and the height of the frame, in screen pixels. */
    eye: readonly [number, number];
    unit: number;
    look: readonly [number, number];
  };
};

const KIND: Record<string, number> = { sky: 1, community: 2, grove: 3, krishna: 4, bird: 5, "tree-left": 6, "tree-right": 7, lotus: 8 };
const LIT = new Set(["krishna", "tree-left", "tree-right", "lotus", "birds", "community"]);
const ease = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

// Parrots: shoulder and heading (radians) in the painting, half body width, wing range.
const flock = [
  { at: [0.852, 0.24], dir: -0.56, half: 0.03, low: -0.75, rate: 11.5, phase: 0 },
  { at: [0.366, 0.475], dir: -0.55, half: 0.034, low: -0.7, rate: 10.6, phase: 1.9 },
  { at: [0.7, 0.465], dir: -0.46, half: 0.03, low: 0.25, rate: 11.9, phase: 3.4 },
  { at: [0.535, 0.705], dir: -0.4, half: 0.026, low: 0.25, rate: 11.1, phase: 4.6 },
  { at: [0.27, 0.905], dir: -0.33, half: 0.022, low: -0.5, rate: 12.4, phase: 5.7 },
];

const VERT = `#version 300 es
in vec2 p; out vec2 uv; uniform vec4 box; uniform vec2 view; uniform vec4 span;
void main(){ uv = mix(span.xy, span.zw, p); vec2 s = (box.xy + p * box.zw) / view; gl_Position = vec4(s.x*2.-1., 1.-s.y*2., 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D art, light;
uniform vec4 box, cell, edge; uniform vec2 sun, shoulder, eye; uniform vec3 wing; uniform float t, alpha, glow, wind, aspect, lod, flap, soft, lit, bend, unit, mist, arrive, spin, flip; uniform int kind;

float hash(vec2 q){ return fract(sin(dot(q, vec2(41.3, 289.1))) * 43758.5); }
float noise(vec2 q){ vec2 i = floor(q), f = fract(q); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
// A mostly still signal with short, natural movements.
float now_(float s){ float n = noise(vec2(t*.45 + s*17., s)); return smoothstep(.35,.65,n)*2.-1.; }
float mask(vec2 q, vec2 c, vec2 r){ return 1. - smoothstep(.45, 1., length((q-c)/r)); }
// Turns the part of the picture inside an ellipse about a joint.
vec2 turn(vec2 q, vec2 joint, vec2 c, vec2 r, float a){ a *= -mask(q,c,r); vec2 d = q-joint; d.y /= aspect; float s = sin(a), k = cos(a);
  d = vec2(k*d.x - s*d.y, s*d.x + k*d.y); d.y *= aspect; return joint + d; }
vec2 breathe(vec2 q, vec2 c, vec2 r, float a){ return q - (q-c)*a*mask(q,c,r); }

vec2 krishna(vec2 q){
  float slow = sin(t*.8);
  q = turn(q, vec2(.54,.25), vec2(.53,.12), vec2(.2,.2), .022*slow);
  q = turn(q, vec2(.49,.09), vec2(.485,.045), vec2(.07,.075), .13*sin(t*1.25+.6) + wind*.3);
  q = breathe(q, vec2(.53,.35), vec2(.17,.16), .014*sin(t*1.5));
  float shawl = mask(q, vec2(.375,.56), vec2(.085,.2)) + .7*mask(q, vec2(.63,.62), vec2(.05,.16));
  q.x -= shawl*(.007*sin(q.y*26.-t*1.9) + .016*wind)*smoothstep(.34,.6,q.y);
  q.x -= .0035*sin(q.y*30.-t*1.5)*mask(q, vec2(.5,.8), vec2(.1,.12));
  q = turn(q, vec2(.306,.28), vec2(.306,.325), vec2(.035,.055), .2*sin(t*1.7) + wind*.4);
  q = turn(q, vec2(.74,.5), vec2(.7,.38), vec2(.13,.13), .035*sin(t*.6+1.) + .02*now_(3.));
  q = turn(q, vec2(.765,.42), vec2(.79,.445), vec2(.05,.05), .3*max(0., sin(t*7.))*smoothstep(.6,.8,noise(vec2(t*.6,9.))));
  q = turn(q, vec2(.315,.7), vec2(.305,.63), vec2(.07,.1), .1*now_(5.) + .02*sin(t*1.3));
  q.x -= .003*sin(q.y*18.+t*1.1)*mask(q, vec2(.24,.85), vec2(.09,.17));
  return q;
}
vec2 leaves(vec2 q, float free){
  float gust = sin(t*.7 + q.y*2.)*.6 + sin(t*1.13 + q.x*5.)*.4;
  q += free*vec2(.0045, .008)*(gust + wind*3.5);
  q += free*.0022*vec2(sin(t*2.1 + q.y*46.+q.x*21.), cos(t*1.8 + q.x*52.));
  return q;
}
vec2 treeLeft(vec2 q){
  q = turn(q, vec2(.215,.235), vec2(.25,.19), vec2(.075,.05), .16*now_(1.));
  q = turn(q, vec2(.285,.265), vec2(.32,.23), vec2(.07,.045), .16*now_(2.));
  float vine = mask(q, vec2(.47,.26), vec2(.08,.12))*smoothstep(.17,.33,q.y) + mask(q, vec2(.25,.5), vec2(.08,.18))*smoothstep(.35,.62,q.y) + mask(q, vec2(.35,.42), vec2(.07,.1))*smoothstep(.34,.48,q.y);
  q.x -= vine*(.016*sin(t*1.1 - q.y*6.) + .06*wind);
  return leaves(q, smoothstep(.18,.75,q.x)*(1.-mask(q, vec2(.24,.26), vec2(.2,.12))));
}
vec2 treeRight(vec2 q){
  q = turn(q, vec2(.7,.37), vec2(.65,.285), vec2(.12,.1), .11*now_(4.) + .02*sin(t*1.2));
  q = breathe(q, vec2(.73,.385), vec2(.1,.05), .02*sin(t*1.7));
  float tail = mask(q, vec2(.85,.64), vec2(.17,.24))*smoothstep(.44,.8,q.y);
  q.x -= tail*(.01*sin(t*.95 - q.y*5.) + .03*wind);
  return leaves(q, smoothstep(.85,.3,q.x)*(1.-mask(q, vec2(.72,.36), vec2(.18,.13))));
}
vec2 lotus(vec2 q){
  q = turn(q, vec2(.187,.62), vec2(.2,.5), vec2(.055,.13), .1*now_(6.) + .025*sin(t*.9));
  q = turn(q, vec2(.225,.7), vec2(.245,.6), vec2(.045,.1), .12*now_(7.) + .025*sin(t*1.1+2.));
  float bird = mask(q, vec2(.18,.66), vec2(.1,.2));
  q.x -= (1.-bird)*(.0028*sin(t*.9 + q.x*17.) + .012*wind)*smoothstep(1.,.4,q.y);
  q.y -= .0016*sin(t*1.2 + q.x*24.);
  return q;
}
vec2 community(vec2 q){
  q = turn(q, vec2(.122,.765), vec2(.133,.7), vec2(.03,.075), .1*now_(8.));
  q = turn(q, vec2(.8,.695), vec2(.786,.655), vec2(.024,.05), .1*now_(9.));
  q.x -= .0011*sin(q.y*330. - t*1.7)*smoothstep(.86,.93,q.y);
  return q;
}

// One parrot, wings beating about the line of its body.
vec2 parrot(vec2 q){
  vec2 f = wing.xy, side = vec2(-f.y, f.x), d = q - shoulder;
  float a = dot(d,f), n = dot(d,side), b = wing.z;
  // The still part widens around the head and along the tail, so only wings beat.
  b += .055*smoothstep(.0,.08,a) + .035*smoothstep(-.12,-.3,a);
  if (abs(n) < b) return q;
  float up = sign(n)*(flap < 0. ? -1. : 1.);
  return shoulder + f*a + side*up*(b + (abs(n)-b)/max(abs(flap), .16));
}

// Walking through a painting: its far point holds still while its edges rush past.
vec2 walk(vec2 q){ vec2 d = box.xy + q*box.zw - eye; d /= max(.2, 1. + bend*length(d)/unit); return (eye + d - box.xy)/box.zw; }
float cloud(vec2 q){ return noise(q)*.55 + noise(q*2.1+7.)*.3 + noise(q*4.3+3.)*.15; }

void main(){
  vec2 q = uv, tx; vec4 c; float bias = lod + soft;
  if (kind == 9) { // a petal on the air
    vec2 d = uv*2.-1.; float s = sin(spin), k = cos(spin); d = vec2(k*d.x-s*d.y, s*d.x+k*d.y); d.y /= .35+.65*abs(cos(spin*1.7+t));
    float r = length(vec2(d.x*(1.25+.5*d.y), d.y)), edge_ = .06 + soft*.5, a = 1.-smoothstep(.8-edge_, .8+edge_*.4, r);
    vec3 col = mix(vec3(.93,.45,.52), vec3(1.,.82,.78), smoothstep(-.7,.7,d.y)); col = mix(col, vec3(.98,.75,.3), lit);
    o = vec4(col*a, a)*alpha; return;
  }
  if (kind <= 3) q = walk(q);
  vec2 home = q;
  if (kind == 4) q = krishna(q); else if (kind == 6) q = treeLeft(q); else if (kind == 7) q = treeRight(q);
  else if (kind == 8) q = lotus(q); else if (kind == 2) q = community(q);
  else if (kind == 3) q = leaves(q, .35*smoothstep(1.,.5,q.y));
  else if (kind == 1) q.x -= .0016*sin(q.y*(230.-90.*q.y) - t*1.25)*smoothstep(.74,.95,q.y);
  tx = q;
  float inside = 1.;
  if (kind == 5) { vec2 r = parrot(q); tx = cell.xy + r*cell.zw; if (distance(r, q) > .002) bias += log2(1./max(abs(flap), .16))*.8; vec2 in_ = step(edge.xy, tx)*step(tx, edge.zw); inside = in_.x*in_.y; }
  if (kind == 2) { tx.x = 1.-abs(1.-abs(q.x)); inside = step(abs(q.x-.5), 1.)*step(0., q.y)*step(q.y, 1.); } // the garden goes on past the picture
  if (kind == 3) { vec2 in_ = step(vec2(0.), home)*step(home, vec2(1.)); inside = in_.x*in_.y; }
  c = textureLod(art, tx, bias)*inside;
  if (kind == 2) {
    // From afar only the homes and garden stand there, their edges lost in mist; the painting's own sky opens last.
    float solid = textureLod(light, tx, max(0., bias-.6)).r, far = 1.-arrive;
    float puff = (cloud(vec2(home.x*7.+t*.05, home.y*9.)) - .5)*.16*far;
    float edge2 = smoothstep(.95, .6, abs(home.x-.5)+puff) * smoothstep(0., .001+.24*far*far, 1.-home.y+puff);
    float lift = smoothstep(0., 1., alpha*1.5 - .5*cloud(vec2(home.x*4.-t*.03, home.y*5.)));
    float a = mix(edge2, 1., smoothstep(.85,1.,arrive)) * lift * mix(solid, 1., smoothstep(.45,1.,arrive)*smoothstep(0., .001+.5*far, home.y));
    // Air between us and the homes thins as we come closer.
    c.rgb = mix(c.rgb, vec3(1.,.87,.66), .42*pow(far, .8)*(.6+.4*smoothstep(.75,.35,home.y)));
    c.rgb += (1.-c.rgb)*vec3(1.,.8,.5)*glow*.2*exp(-length(sun-box.xy-uv*box.zw)/box.w*2.6);
    c.rgb += vec3(1.,.9,.7)*.16*smoothstep(.88,.95,home.y)*smoothstep(.62,.9, noise(vec2(home.x*110., home.y*300.-t*.9)));
    o = vec4(c.rgb, 1.)*a*inside; return;
  }
  vec2 px = box.xy + uv*box.zw, to = sun - px; float far = length(to)/box.w;

  if (lit > 0.) {
    vec3 g = textureLod(light, tx, max(0., bias-1.)).rgb; vec3 n; n.xy = (g.rg*255.-128.)/127.; n.x *= flip;
    n.z = sqrt(max(.04, 1.-dot(n.xy,n.xy)));
    vec2 dir = normalize(to + vec2(.01));
    vec3 L = normalize(vec3(dir*.8 + vec2(0.,-.35), .72));
    float day = dot(n,L)*.5+.5, amount = kind == 4 ? .9 : kind == 5 ? .8 : kind == 8 ? .42 : .55;
    float shade = mix(1., .5 + .72*day*day*1.35, amount);
    vec3 cool = vec3(.9,.95,1.08), warm = vec3(1.1,1.02,.88);
    c.rgb *= shade*mix(vec3(1.), mix(cool, warm, smoothstep(.35,.95,day)), amount);
    // Bright whites roll off gently and keep their detail.
    vec3 e = max(vec3(0.), c.rgb - .82*c.a); c.rgb -= e*(e/(e + .22*c.a + 1e-4));
    // Sunlight wrapping the edges that face it.
    float rim = pow(1.-n.z, 1.6)*max(0., dot(normalize(n.xy+1e-4), dir));
    c.rgb += max(vec3(0.), c.a-c.rgb)*rim*1.5*vec3(1.,.72,.36)*(.24+.3*glow)*amount;
    // Gold and jewels catch the light.
    vec3 glint = normalize(L + vec3(.25*sin(t*.7), .12*cos(t*.9), 1.));
    c.rgb += c.a*g.b*pow(max(0., dot(n,glint)), 34.)*vec3(1.,.86,.55)*.5*amount;
    // Skin, silk and feather sheen.
    c.rgb += max(vec3(0.), c.a-c.rgb)*pow(max(0., dot(n, normalize(L+vec3(0,0,1)))), 9.)*.07*amount;
  }
  if (kind == 1) {
    float breath = .85+.15*sin(t*.5);
    vec3 halo = vec3(1.,.8,.5)*glow*breath*(.34*exp(-far*9.) + .15*exp(-far*3.));
    vec2 d = normalize(to + 1e-4); float tw = t*.05;
    float ray = smoothstep(.4,.85, noise(d*4.2 + tw)*.6 + noise(d*10. - tw)*.45);
    halo += vec3(1.,.84,.58)*ray*glow*.3*smoothstep(.015,.1,far)*exp(-far*2.2);
    halo = 1. - exp(-halo*vec3(2.3,2.2,1.9)); c.rgb += halo*(1.-c.rgb); // light over light never burns out
    float water = smoothstep(.745,.8,q.y);
    float spark = smoothstep(.72,.95, noise(vec2(q.x*170., q.y*520. - t*1.1))*noise(vec2(q.x*60.+t*.4, q.y*300.))*1.9);
    c.rgb += vec3(1.,.9,.66)*water*spark*exp(-pow((px.x-sun.x)/(box.z*.13), 2.))*(.25+.35*glow);
  }
  if (kind == 1 && mist > 0.) {
    // The far bank goes into morning mist, and the homes come out of it.
    float band = smoothstep(.3,.56,q.y)*(1.-.85*smoothstep(.68,.8,q.y)), drift = cloud(vec2(q.x*5.-t*.04, q.y*9.));
    c.rgb = mix(c.rgb, mix(vec3(1.,.86,.64), vec3(.98,.9,.76), drift), band*smoothstep(0., 1., mist*1.6 - .6*drift));
  }
  if (kind == 3) {
    c.rgb += (c.a-c.rgb)*vec3(1.,.8,.5)*glow*.2*exp(-far*2.6);
  }
  if (kind == 4) {
    // Prakat: he does not fade in like a picture, he appears. First a form of pure golden light,
    // then his painted form fills in outward from the heart behind a burning edge, and a soft
    // aura stays about him. Leaving, the same happens in reverse and he returns into the light.
    float r = alpha, n = cloud(home*7. + vec2(0., -t*.35));
    float d = length((home - vec2(.5,.44))*vec2(1.15,1.));
    float front = r*1.55 - (d*1.15 + n*.3);
    float solid = smoothstep(0., .16, front);
    float burn = smoothstep(-.07, 0., front)*(1.-smoothstep(0., .13, front));
    float form = smoothstep(-.5, -.02, front)*(1.-solid);
    vec3 gold = vec3(1.,.82,.48), white = vec3(1.,.96,.86);
    float pulse = .85 + .15*sin(t*1.6);
    vec3 col = c.rgb*solid + c.a*(gold*form*.85*pulse + mix(gold, white, .6)*burn*2.2);
    float a = c.a*clamp(solid + form*.8 + burn, 0., 1.);
    // aura: a blurred silhouette of him, brightest while he is appearing, then a quiet glow
    float halo = textureLod(art, tx, bias + 5.5).a;
    float aura = halo*(1.-c.a)*smoothstep(0., .3, r)*(.22 + .55*(1.-smoothstep(.6, 1., r)))*(.8+.2*sin(t*1.1));
    // sparks of light rising off him as he takes form
    float spark = smoothstep(.86, .97, noise(vec2(home.x*90., home.y*60. + t*2.4)))*halo*(1.-smoothstep(.7, 1., r))*smoothstep(0., .25, r);
    col += gold*aura + white*spark*.9; a = max(a, max(aura, spark*.9));
    o = vec4(col, a); return;
  }
  o = c*alpha;
}`;

type Tex = { tex: WebGLTexture; w: number; h: number };

export type Living = {
  has: (ids: string[]) => boolean;
  need: (ids: string[]) => void;
  draw: (items: Item[], mood: Mood, seconds: number) => void;
  destroy: () => void;
};

export function createLiving(canvas: HTMLCanvasElement, onReady: () => void, onLost: () => void): Living | null {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "high-performance" });
  if (!gl) return null;
  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  };
  const prog = gl.createProgram()!;
  try {
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog);
  } catch (e) { console.warn("Living scene unavailable:", e); return null; }
  gl.useProgram(prog);
  const at = new Map<string, WebGLUniformLocation | null>();
  const u = (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(prog, n)); return at.get(n)!; };
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.bindAttribLocation(prog, 0, "p");
  const p = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.uniform1i(u("art"), 0); gl.uniform1i(u("light"), 1);

  const textures = new Map<string, Tex>(), asked = new Set<string>();
  let dead = false;
  // one picture reaches the graphics card at a time, so the page never skips a beat
  let turn: Promise<unknown> = Promise.resolve();
  const load = (name: string) => {
    if (asked.has(name)) return;
    asked.add(name);
    const img = new Image();
    img.src = `/art/${name}.webp`;
    const decoded = img.decode();
    turn = Promise.allSettled([decoded, turn]).then(() => new Promise((r) => setTimeout(r, 60))).then(() => decoded).then(() => {
      if (dead || gl.isContextLost()) return;
      const tex = gl.createTexture()!;
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !name.endsWith("-light"));
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      textures.set(name, { tex, w: img.naturalWidth, h: img.naturalHeight });
      onReady();
    }).catch(() => {}); // the ordinary pictures stay in place
  };
  const files = (ids: string[]) => ids.flatMap((id) => { const n = id === "parrots" ? "birds" : artOf(id); return LIT.has(n) ? [n, `${n}-light`] : [n]; });
  const lost = (e: Event) => { e.preventDefault(); dead = true; onLost(); };
  canvas.addEventListener("webglcontextlost", lost);

  const quad = (x: number, y: number, w: number, h: number, span: number[]) => { gl.uniform4f(u("box"), x, y, w, h); gl.uniform4f(u("span"), span[0], span[1], span[2], span[3]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };

  return {
    has: (ids) => !dead && files(ids).every((f) => textures.has(f)),
    need: (ids) => files(ids).forEach(load),
    draw(items, mood, t) {
      if (dead) return;
      const W = canvas.clientWidth, H = canvas.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(4.2e6 / Math.max(1, W * H)));
      const cw = Math.round(W * dpr), ch = Math.round(H * dpr);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      gl.viewport(0, 0, cw, ch); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(u("view"), W, H); gl.uniform1f(u("t"), t); gl.uniform1f(u("glow"), mood.glow); gl.uniform1f(u("wind"), mood.wind); gl.uniform2f(u("sun"), ...mood.sun);
      const { camera, eye, unit, look } = mood.walk ?? { camera: 0, eye: [0, 0] as const, unit: 1, look: [0, 0] as const };
      gl.uniform2f(u("eye"), ...eye); gl.uniform1f(u("unit"), unit); gl.uniform1f(u("mist"), ease(0.8, 1.2, camera)); gl.uniform1f(u("arrive"), ease(2, 3, camera));
      for (const it of items) {
        const bend = it.bend ?? 0;
        if (it.opacity <= 0 || (it.id !== "community" && (it.x > W || it.x + it.w < 0 || it.y > H || it.y + it.h < 0))) continue;
        const flying = it.id === "parrots", name = flying ? "birds" : artOf(it.id), tex = textures.get(name), light = textures.get(`${name}-light`);
        if (!tex) continue;
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex.tex);
        if (light) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, light.tex); }
        gl.uniform1f(u("lit"), light && it.id !== "community" ? 1 : 0); gl.uniform1f(u("alpha"), it.opacity); gl.uniform1f(u("aspect"), it.w / it.h);
        gl.uniform1f(u("bend"), bend); gl.uniform1f(u("flip"), it.flip ? -1 : 1); gl.uniform1i(u("kind"), KIND[flying ? "bird" : artOf(it.id)]);
        const scale = (flying ? 1024 : tex.w) / (it.w * dpr);
        gl.uniform1f(u("lod"), Math.max(0, Math.log2(scale) - 0.35));
        // Nearest layers fall out of focus as they pass the eye.
        gl.uniform1f(u("soft"), flying || bend || it.id === "sky" ? 0 : Math.min(3, Math.max(0, Math.log2((it.near ?? 1) / 1.45)) * 1.7));
        // Bent pictures reach past their own box.
        if ((bend > 0 && it.id !== "sky") || it.id === "community") { quad(it.x - it.w / 2, it.y - it.h / 2, it.w * 2, it.h * 2, [-0.5, -0.5, 1.5, 1.5]); continue; }
        if (!flying) { quad(it.x, it.y, it.w, it.h, it.flip ? [1, 0, 0, 1] : [0, 0, 1, 1]); continue; }

        flock.forEach((b, i) => {
          const [ax, ay, aw, ah] = birds[i].art, [cx, cy, cw2, ch2] = birds[i].atlas;
          // Beat, then glide, as ringnecks do.
          const beat = 0.5 + 0.5 * Math.sin(t * 0.9 + b.phase * 2.1), power = 0.35 + 0.65 * Math.min(1, beat * 1.6);
          const stroke = 0.5 + 0.5 * Math.cos(t * b.rate + b.phase);
          gl.uniform1f(u("flap"), 1 - (1 - b.low) * power * (1 - stroke));
          const dx = 0.022 * Math.sin(t * 0.8 + b.phase * 1.7), dy = 0.02 * Math.sin(t * 1.1 + b.phase * 2.3) - 0.012 * power * Math.sin(t * b.rate + b.phase);
          gl.uniform2f(u("shoulder"), b.at[0], b.at[1]); gl.uniform3f(u("wing"), Math.cos(b.dir), Math.sin(b.dir), b.half);
          gl.uniform4f(u("cell"), cx - (ax / aw) * cw2, cy - (ay / ah) * ch2, cw2 / aw, ch2 / ah);
          gl.uniform4f(u("edge"), cx, cy, cx + cw2, cy + ch2);
          const pad = 0.2;
          quad(it.x + (ax - pad + dx) * it.w, it.y + (ay - pad + dy) * it.h, (aw + pad * 2) * it.w, (ah + pad * 2) * it.h, [ax - pad, ay - pad, ax + aw + pad, ay + ah + pad]);
        });
      }
      // Petals hang in the air all along the path, and the camera walks through them.
      if (!mood.walk) return;
      gl.uniform1i(u("kind"), 9);
      const [ex, ey] = eye, count = W < 768 ? 22 : 38;
      for (let i = 0; i < count; i++) {
        const r = (n: number) => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return v - Math.floor(v); };
        const z = 0.12 + ((((r(1) * 2.4 - camera * 1.5 - t * 0.035) % 2.4) + 2.4) % 2.4), size = (0.0075 + 0.006 * r(2)) * unit / z;
        const x = ex + ((r(3) - 0.5) * 2.6 + 0.05 * Math.sin(t * 0.5 + i) + mood.wind * 0.03) * unit / z - look[0] * 20 / z;
        const y = ey + (((r(4) + t * 0.018) % 1) * 1.7 - 0.85) * unit / z;
        if (x < -size || x > W + size || y < -size || y > H + size) continue;
        gl.uniform1f(u("alpha"), 0.9 * ease(2.5, 1.7, z) * ease(0.12, 0.3, z)); gl.uniform1f(u("soft"), ease(0.6, 0.15, z)); gl.uniform1f(u("spin"), r(5) * 6.28 + t * (0.4 + r(6))); gl.uniform1f(u("lit"), r(7) > 0.7 ? 1 : 0);
        quad(x - size, y - size, size * 2, size * 2, [0, 0, 1, 1]);
      }
    },
    destroy() { dead = true; canvas.removeEventListener("webglcontextlost", lost); textures.forEach((x) => gl.deleteTexture(x.tex)); gl.deleteProgram(prog); },
  };
}
