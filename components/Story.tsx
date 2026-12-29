"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LAST, artOf, baseWidth, copyAt, layerAt, layers, sceneAt, type Mode } from "@/lib/story";
import { createLiving } from "@/lib/living";
import { scrollToY } from "./Motion";
import Words from "./Words";

const chapters = ["Before dawn", "Krishna's flute", "Lotus water", "The community"];
export const MOBILE = "(max-width: 767px), (max-aspect-ratio: 4/5)";

/*
  The opening scroll. The stage stays pinned while the page scrolls past it;
  scroll position becomes a scene number (0 to 3) and a camera walks through
  the layers in lib/story.ts. The first scene is written into the
  HTML, so the picture is correct before any script runs. Once its textures
  are ready, the living scene (lib/living.ts) takes over from the pictures.
*/
export default function Story() {
  const root = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const q = <T extends HTMLElement>(s: string) => [...el.querySelectorAll<T>(s)];
    const arts = layers.map((l) => ({ ...l, el: el.querySelector<HTMLElement>(`[data-layer="${l.id}"]`)! }));
    const copies = q("[data-scene]");
    const actions = el.querySelector<HTMLElement>(".story-actions")!;
    const hint = el.querySelector<HTMLElement>(".story-hint")!;
    const stage = el.querySelector<HTMLElement>(".story-stage")!;
    const mobile = matchMedia(MOBILE), reduce = matchMedia("(prefers-reduced-motion: reduce)");

    const canvas = el.querySelector("canvas")!;
    const ids = (m: Mode) => layers.filter((l) => l[m]).map((l) => l.id);
    const wakeUp = () => {
      const need = ids(mode());
      stage.classList.toggle("is-living", !!living?.has(need));
    };
    const living = reduce.matches ? null : createLiving(canvas, () => wakeUp(), () => stage.classList.remove("is-living"));

    let raf = 0, p = -1, wind = 0, near = true, lookX = 0, lookY = 0, aimX = 0, aimY = 0, startY = 0, endY = 0, last = 0;
    const mode = (): Mode => (mobile.matches ? "mobile" : "desktop");

    // On wide screens the words change as in the Figma prototype (Smart Animate,
    // ease in and out, 1.4s): each text moves and resizes into the next one's
    // place while the two dissolve. Scrolling starts the change and time finishes
    // it, so it is never left halfway. `said` is the scene the words are at.
    const CHANGE = 1400;
    type Box = { el: HTMLElement; x: number; y: number; size: number };
    let boxes: Box[][] = [], said = -1, scene = 0;
    const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
    const boxOf = (c: HTMLElement, tag: string): Box => {
      const t = c.querySelector<HTMLElement>(tag)!;
      return { el: t, x: c.offsetLeft + t.offsetLeft + t.offsetWidth / 2, y: c.offsetTop + t.offsetTop + t.offsetHeight / 2, size: parseFloat(getComputedStyle(t).fontSize) };
    };
    const speak = () => {
      const from = Math.min(boxes.length - 2, Math.floor(said)), t = ease(said - from);
      boxes.forEach((parts, n) => parts.forEach((b, k) => {
        const shown = n === from ? 1 - t : n === from + 1 ? t : 0;
        b.el.style.opacity = shown.toFixed(3);
        if (!shown) return;
        const a = boxes[from][k], z = boxes[from + 1][k];
        // a missing line (hidden, no size) has nowhere to travel to: its partner just fades where it stands
        if (!a.el.offsetWidth || !z.el.offsetWidth) { b.el.style.transform = "none"; return; }
        const mix = (u: number, v: number) => u + (v - u) * t;
        b.el.style.transform = `translate3d(${(mix(a.x, z.x) - b.x).toFixed(1)}px, ${(mix(a.y, z.y) - b.y).toFixed(1)}px, 0) scale(${(mix(a.size, z.size) / b.size).toFixed(4)})`;
      }));
      // read live: the heading can move after measuring (late styles), and the buttons must stay under it
      startY = copies[0].offsetTop + copies[0].offsetHeight + 30; endY = actions.offsetTop;
      actions.style.transform = `translate3d(0, ${((startY - endY) * (1 - ease(Math.min(1, said)))).toFixed(1)}px, 0)`;
    };

    // The buttons sit under the first heading, then settle at the bottom centre.
    const measure = () => {
      actions.style.transform = "";
      const first = copies[0];
      startY = first.offsetTop + first.offsetHeight + 30;
      endY = actions.offsetTop;
      for (const b of boxes.flat()) b.el.removeAttribute("style");
      boxes = mode() === "desktop" ? copies.map((c) => [boxOf(c, "h1, h2"), boxOf(c, "p")]) : [];
      if (boxes.length) for (const c of copies) { c.style.opacity = "1"; c.style.transform = "none"; c.style.setProperty("--p", "1"); }
    };

    const draw = () => {
      const m = mode(), alive = stage.classList.contains("is-living");
      if (!alive) for (const a of arts) {
        const track = a[m];
        if (!track) continue;
        const s = layerAt(track, p, m);
        a.el.style.transform = s.transform;
        a.el.style.opacity = String(s.opacity);
        a.el.style.visibility = s.opacity ? "visible" : "hidden";
      }
      if (!boxes.length) copies.forEach((c) => {
        const n = Number(c.dataset.scene);
        const s = copyAt(n, p);
        c.style.opacity = String(s.opacity);
        c.style.setProperty("--p", String(p <= n ? Math.min(1, s.opacity * 1.05) : 1));
        c.style.transform = `translate3d(0, ${s.shift}px, 0) scale(${s.near})`;
      });
      if (boxes.length) speak();
      const h = Math.max(0, 1 - p / 0.25);
      hint.style.opacity = String(h);
      hint.style.transform = `translate3d(0, ${((1 - h) * 60).toFixed(1)}px, 0)`;
      setChapter(Math.round(p));
    };

    // The living scene keeps moving while it is on screen, even when the page is still.
    const paint = (now: number) => {
      const m = mode(), W = canvas.clientWidth, H = canvas.clientHeight;
      const { items, camera, eye, unit } = sceneAt(m, p, W, H, [lookX, lookY]), sky = items[0];
      // The painted sun: in the river sky first, then in the community's sky.
      const home = items.find((i) => i.id === "community"), h = smooth(2.35, 2.9, camera);
      const sunAt = (b: typeof sky, x: number, y: number) => {
        const dx = b.x + b.w * x - eye[0], dy = b.y + b.h * y - eye[1], out = 1 / (1 - (b.bend * Math.hypot(dx, dy)) / unit);
        return [eye[0] + dx * out, eye[1] + dy * out];
      };
      const a = sunAt(sky, 0.7205, 0.311), b = home ? sunAt(home, 0.737, 0.299) : a;
      const glow = 0.4 + 0.6 * Math.exp(-((camera - 1) ** 2) * 3) + 0.25 * h;
      living!.draw(items, { sun: [a[0] + (b[0] - a[0]) * h, a[1] + (b[1] - a[1]) * h], glow, wind, walk: { camera, eye, unit, look: [lookX, lookY] } }, now / 1000);
    };

    const target = () => {
      const end = LAST[mode()];
      const r = el.getBoundingClientRect();
      const t = Math.min(end, Math.max(0, (-r.top / (r.height - stage.offsetHeight)) * end));
      // Reduced motion: only the first and last scenes, as still pictures.
      return reduce.matches ? (t < end / 2 ? 0 : end) : t;
    };

    const tick = (now: number) => {
      const t = target();
      const dt = Math.min(50, now - last || 16);
      last = now;
      const next = p < 0 || reduce.matches ? t : p + (t - p) * (1 - Math.exp(-dt / 180));
      const done = Math.abs(t - next) < 0.0005;
      const speed = ((done ? t : next) - p) / dt;
      wind += (Math.max(-1, Math.min(1, speed * 260)) - wind) * (1 - Math.exp(-dt / 260));
      const turn = 1 - Math.exp(-dt / 220);
      lookX += (aimX - lookX) * turn; lookY += (aimY - lookY) * turn;
      const moved = p !== (done ? t : next);
      p = done ? t : next;
      // A little past halfway, so resting between two scenes never flickers.
      if (Math.abs(p - scene) > 0.52) scene = Math.round(p);
      const telling = said !== scene;
      if (telling) {
        const step = (dt / CHANGE) * Math.max(1, Math.abs(scene - said));
        said = reduce.matches || Math.abs(scene - said) <= step ? scene : said + Math.sign(scene - said) * step;
      }
      if (moved || telling) draw();
      const alive = near && stage.classList.contains("is-living");
      if (alive) paint(now);
      raf = done && !alive && said === scene ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } };
    // Moving the mouse looks around a little.
    const onLook = (e: PointerEvent) => { if (e.pointerType === "mouse") { aimX = (e.clientX / innerWidth) * 2 - 1; aimY = (e.clientY / innerHeight) * 2 - 1; } };
    stage.addEventListener("pointermove", onLook, { passive: true });
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) wake(); });
    io.observe(stage);
    const ready = new MutationObserver(() => { draw(); wake(); });
    ready.observe(stage, { attributes: true, attributeFilter: ["class"] });
    const snap = () => { p = target(); said = scene = Math.round(p); draw(); };
    // Preparing the living scene is heavy, so it waits until the opening (Loader) has played.
    const rouse = () => { if (document.documentElement.classList.contains("is-loading")) return; living?.need(ids(mode())); wakeUp(); };
    const reset = () => {
      rouse();
      layers.forEach((l, i) => arts[i].el.removeAttribute("style"));
      arts.forEach((a) => Object.entries(vars(a)).forEach(([k, v]) => a.el.style.setProperty(k, String(v))));
      measure(); snap();
    };

    // On phones the address bar comes and goes while scrolling; that small
    // change of height is not a new layout, so the scene is left alone.
    let lastW = innerWidth, lastH = innerHeight;
    const onResize = () => {
      const w = innerWidth, h = innerHeight;
      if (w === lastW && Math.abs(h - lastH) < 160 && matchMedia("(pointer: coarse)").matches) return;
      lastW = w; lastH = h; reset();
    };

    document.documentElement.classList.add("is-ready");
    measure(); snap();
    rouse();
    addEventListener("loader:done", rouse);
    document.fonts?.ready.then(() => { measure(); draw(); });
    // re-measure when the opening heading changes height (late font, new copy, styles), so the buttons stay under it
    const headingSize = new ResizeObserver(() => { measure(); draw(); });
    headingSize.observe(copies[0]);
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", onResize);
    addEventListener("story:snap", snap);
    reduce.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); headingSize.disconnect(); ready.disconnect(); living?.destroy();
      stage.removeEventListener("pointermove", onLook);
      removeEventListener("loader:done", rouse);
      removeEventListener("scroll", wake);
      removeEventListener("resize", onResize);
      removeEventListener("story:snap", snap);
      reduce.removeEventListener("change", reset);
    };
  }, []);

  const jump = (i: number) => {
    const el = root.current!;
    const stage = el.querySelector<HTMLElement>(".story-stage")!;
    scrollToY(el.offsetTop + ((el.offsetHeight - stage.offsetHeight) * i) / LAST.desktop, 2.6);
  };

  return (
    <section className="story" id="top" ref={root} aria-label="Welcome to the groves of Braj">
      <div className="story-stage">
        <div className="story-art" aria-hidden>
          {layers.map((l) => (
            <div key={l.id} data-layer={l.id} className={`layer layer--${l.anchor}${l.mobile ? "" : " layer--desktop"}`} style={vars(l)}>
              <img src={`/art/${artOf(l.id)}.webp`} alt="" draggable={false} loading={["community", "krishna", "parrots", "gate-left", "gate-right"].includes(l.id) ? "lazy" : "eager"} decoding="async" />
            </div>
          ))}
        </div>
        <canvas className="story-living" aria-hidden />

        <div className="story-copy story-copy--1" data-scene="0">
          <h1><Words>{"Years From Now, Which\nMornings Will You Remember?"}</Words></h1>
          <p hidden />
        </div>
        <div className="story-copy story-copy--2 is-later" data-scene="1">
          <h2><Words>{"Perhaps the One That Made\nYou Stop and Listen."}</Words></h2>
          <p>Krishna&rsquo;s flute, carried across the riverbank.</p>
        </div>
        <div className="story-copy story-copy--3 is-later" data-scene="2">
          <h2><Words>{"The One Where You Forgot\nAll About Time."}</Words></h2>
          <p>Or the one you wished would last a little longer&hellip;</p>
        </div>
        <div className="story-copy story-copy--4 is-later" data-scene="3">
          <h2><Words>What If Life Gave You More Mornings Like These?</Words></h2>
          <p hidden />
        </div>

        <div className="story-actions" data-open={menu || undefined}>
          <a className="btn btn--primary" href="/#plan" onClick={() => setMenu(false)}>Explore the Master Plan</a>
          <a className="btn btn--secondary" href="/#visit" onClick={() => setMenu(false)}>Book a Site Visit</a>
          <button type="button" className="story-fab" aria-expanded={menu} aria-label={menu ? "Close the menu" : "Open the explore menu"} onClick={() => setMenu((m) => !m)}>
            <span className="story-fab-icon" aria-hidden /><span>{menu ? "Close" : "Explore"}</span>
          </button>
        </div>

        <div className="story-rail" role="group" aria-label="Scenes">
          {chapters.map((c, i) => (
            <button key={c} type="button" aria-label={`Go to scene ${i + 1}: ${c}`} aria-current={i === chapter ? "step" : undefined} onClick={() => jump(i)} />
          ))}
        </div>
        <p className="story-hint" aria-hidden>Scroll to enter the grove</p>
      </div>
    </section>
  );
}

const smooth = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Sizes and the first scene for both layouts, as CSS variables. */
function vars(l: (typeof layers)[number]): CSSProperties {
  const d = layerAt(l.desktop, 0, "desktop"), m = l.mobile && layerAt(l.mobile, 0, "mobile");
  return {
    "--ratio": l.ratio,
    "--dw": baseWidth(l.desktop), "--dt": d.transform, "--do": d.opacity,
    ...(l.mobile && m ? { "--mw": baseWidth(l.mobile), "--mt": m.transform, "--mo": m.opacity } : {}),
  } as CSSProperties;
}
