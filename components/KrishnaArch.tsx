"use client";

import { useEffect, useRef } from "react";
import { createLiving } from "@/lib/living";

/** The arch in "Our story": the same Krishna, lit and breathing. */
export default function KrishnaArch() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current!, canvas = el.querySelector("canvas")!, ids = ["sky", "krishna"];
    let raf = 0, seen = false;
    const living = createLiving(canvas, () => living?.has(ids) && el.classList.add("is-living"), () => el.classList.remove("is-living"));
    if (!living) return;
    const frame = (now: number) => {
      raf = seen ? requestAnimationFrame(frame) : 0;
      if (!living.has(ids)) return;
      const w = canvas.clientWidth, h = canvas.clientHeight, r = el.getBoundingClientRect();
      // Figure and river move at different speeds, which gives the arch real depth.
      const drift = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
      const sw = w * 1.86, sh = sw / 1.5, sy = -(sh - h) / 2 - drift * h * 0.045;
      living.draw([
        { id: "sky", x: -0.12 * w, y: sy, w: sw, h: sh, opacity: 1 },
        { id: "krishna", x: -0.02 * w, y: 0.1452 * h + drift * h * 0.05, w: w * 1.04, h: w * 1.04, opacity: 1 },
      ], { sun: [w * 0.62, h * 0.22], glow: 0.55, wind: 0 }, now / 1000);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { living.need(ids); if (!raf) raf = requestAnimationFrame(frame); }
    }, { rootMargin: "300px" });
    io.observe(el);
    return () => { seen = false; cancelAnimationFrame(raf); io.disconnect(); living.destroy(); };
  }, []);
  return (
    <div className="about-arch" ref={root} data-scrub>
      <img className="about-sky" src="/art/sky.webp" alt="" loading="lazy" />
      <img className="about-krishna" src="/art/krishna.webp" alt="Shri Krishna playing the flute beside a cow and a peacock" loading="lazy" />
      <canvas aria-hidden />
    </div>
  );
}
