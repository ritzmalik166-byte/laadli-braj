"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const CLIMB = 32; // degrees the flying picture already points up

/**
 * A small parrot that rises out of the lotus pond as the map comes into view and settles on the chosen
 * community's tab; choose another and it flies across. It starts over once the section has left the screen.
 * With reduced motion it simply sits on the chosen tab. pond is where it rises from, in % of the map.
 */
export default function PlanParrot({ community, pond }: { community: string; pond: Point }) {
  const bird = useRef<HTMLDivElement>(null);
  const ripple = useRef<HTMLSpanElement>(null);
  const move = useRef<() => void>(() => {});

  useEffect(() => {
    const el = bird.current!, water = ripple.current!, section = el.closest<HTMLElement>("section")!, home = el.parentElement!;
    const tabs = section.querySelector<HTMLElement>(".tabs")!, map = section.querySelector<HTMLElement>(".map")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let state: "away" | "flying" | "sat" = "away", raf = 0, settle = 0, size = 1, at: Point = { x: 0, y: 0 };

    const local = (x: number, y: number): Point => { const s = home.getBoundingClientRect(); return { x: x - s.left, y: y - s.top }; };
    const perch = () => {
      const tab = tabs.querySelector('[aria-pressed="true"]')!.getBoundingClientRect();
      return local(tab.left + tab.width / 2, tabs.getBoundingClientRect().top + 1);
    };
    const water0 = () => { const m = map.getBoundingClientRect(); return { x: m.left + (m.width * pond.x) / 100, y: m.top + (m.height * pond.y) / 100 }; };
    const put = (p: Point, scale = 1) => { at = p; size = scale; el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) scale(${scale.toFixed(3)})`; };
    const sit = () => { state = "sat"; put(perch()); el.dataset.state = "sat"; };

    const fly = (from: Point, rising: boolean) => {
      cancelAnimationFrame(raf);
      state = "flying"; el.dataset.state = "flying";
      const goal = perch(), far = Math.hypot(goal.x - from.x, goal.y - from.y);
      const time = rising ? 2800 : clamp(900 + far * 1.6, 1100, 1800);
      const side = Math.sign(goal.x - from.x) || 1;
      const small = size;
      let begun = 0, last = from, tilt = 0;
      const step = (now: number) => {
        begun ||= now;
        const k = clamp((now - begun) / time, 0, 1), t = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2, u = 1 - t;
        const to = perch(); // asked for every frame, so it still lands on the tab if the page shifts meanwhile
        // out of the pond it swings wide and climbs; either way it comes down onto the tab from above
        const a = rising ? { x: from.x - side * 70, y: from.y - 130 } : { x: mix(from.x, to.x, 0.15), y: from.y - 62 };
        const b = rising ? { x: to.x - side * 120, y: to.y - 110 } : { x: mix(from.x, to.x, 0.8), y: to.y - 66 };
        const on = (i: "x" | "y") => u ** 3 * from[i] + 3 * u * u * t * a[i] + 3 * u * t * t * b[i] + t ** 3 * to[i];
        const p = { x: on("x"), y: on("y") }, vx = p.x - last.x, vy = p.y - last.y;
        last = p;
        if (Math.abs(vx) > 0.4) el.style.setProperty("--face", vx < 0 ? "-1" : "1");
        if (Math.hypot(vx, vy) > 0.2) {
          const heading = clamp((Math.atan2(vy, Math.abs(vx)) * 180) / Math.PI, -46, 0) + CLIMB;
          tilt = mix(tilt, mix(heading, -10, clamp((k - 0.72) / 0.22, 0, 1)), 0.14); // rears up to brake before it lands
        }
        el.style.setProperty("--tilt", `${tilt.toFixed(1)}deg`);
        el.style.opacity = rising ? String(clamp(k * 9, 0, 1)) : "1";
        // in the open it comes a little nearer, so the painting can be seen, and is back to its seated size as it lands
        const near = 1 + 0.35 * Math.sin(Math.PI * clamp(k * 1.05, 0, 1));
        put(p, near * mix(rising ? 0.3 : small, 1, clamp(k / 0.4, 0, 1)));
        if (k < 1) raf = requestAnimationFrame(step); else sit();
      };
      raf = requestAnimationFrame(step);
    };

    const look = () => {
      const s = section.getBoundingClientRect();
      if (s.bottom < 0 || s.top > innerHeight) {
        if (state !== "away") { cancelAnimationFrame(raf); state = "away"; el.dataset.state = "away"; water.classList.remove("is-on"); }
        return;
      }
      if (state !== "away") return;
      const w = water0();
      if (w.y < 0 || w.y > innerHeight * 0.9) return;
      const from = local(w.x, w.y);
      water.style.left = `${from.x}px`; water.style.top = `${from.y}px`; water.classList.add("is-on");
      fly(from, true);
    };

    // looked at again once the scroll has stopped: the map tilts up a moment after it, and the pond with it
    const onScroll = () => { look(); clearTimeout(settle); settle = window.setTimeout(look, 160); };

    move.current = () => { if (state === "away") return; if (still) sit(); else fly(at, false); };
    const sizes = new ResizeObserver(() => { if (state === "sat") put(perch()); });
    sizes.observe(section); sizes.observe(tabs);
    if (still) sit();
    else { addEventListener("scroll", onScroll, { passive: true }); onScroll(); }
    return () => { cancelAnimationFrame(raf); clearTimeout(settle); sizes.disconnect(); removeEventListener("scroll", onScroll); };
  }, [pond.x, pond.y]);

  useEffect(() => { move.current(); }, [community]);

  const part = (name: string, className: string) => <img className={className} src={`/art/parrot-${name}.webp`} width={420} height={420} alt="" />;
  return (
    <>
      <span ref={ripple} className="parrot-ripple" aria-hidden><i /><i /><i /></span>
      <div ref={bird} className="parrot" data-state="away" aria-hidden>
        <div className="parrot-face">
          <div className="parrot-fly">{part("fly-body", "")}{part("fly-wing", "parrot-wing")}</div>
          <div className="parrot-sit">{part("sit-body", "")}{part("sit-head", "parrot-head")}</div>
        </div>
      </div>
    </>
  );
}
