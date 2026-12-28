"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const NAME = "Laadli Group";
const LONGEST = 10000; // a slow connection still gets in; the pictures finish arriving behind it
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/*
  The opening curtain. The ghats at night, almost black at first, are slowly
  lit as the grove's pictures really load (Story reports them through
  "story:progress"); the name sets letter by letter and a counter keeps
  honest time. Then the dark lifts away upwards like a curtain of evening.
  Without a script it never shows; see .loader in story.css.
*/
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current!, html = document.documentElement;
    const count = el.querySelector<HTMLElement>(".loader-count")!;
    const scene = el.querySelector<HTMLImageElement>(".loader-scene")!;
    if (scene.complete && scene.naturalWidth) scene.classList.add("is-in");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = () => { html.classList.remove("is-loading", "is-opening"); setDone(true); };
    // Someone arriving at a section, or part-way down, goes straight there.
    if (location.hash || scrollY > innerHeight / 2) { finish(); return; }

    let seen = false;
    try { seen = !!sessionStorage.getItem("grove"); sessionStorage.setItem("grove", "1"); } catch { /* private mode */ }
    // The first visit is given time to breathe; a return visit is quicker.
    const shortest = still ? 0 : seen ? 2800 : 5800;
    let loaded = 0, b = 0, raf = 0, start = 0, last = 0, full = 0, opened = 0, shown = -1;
    const onProgress = (e: Event) => { loaded = Math.max(loaded, (e as CustomEvent<number>).detail); };
    const hold = (e: Event) => { e.preventDefault(); e.stopPropagation(); };
    addEventListener("story:progress", onProgress);
    el.addEventListener("wheel", hold, { passive: false });
    el.addEventListener("touchmove", hold, { passive: false });

    const tick = (now: number) => {
      start ||= now;
      const dt = Math.min(50, now - (last || now)), age = now - start;
      last = now;
      // An oil lamp never burns quite steady.
      const f = Math.sin(age / 97) * 0.5 + Math.sin(age / 41 + 1.3) * 0.3 + Math.sin(age / 13 + 0.4) * 0.2;
      el.style.setProperty("--f", f.toFixed(3));
      if (!opened) {
        const goal = age > LONGEST ? 1 : Math.min(loaded, shortest ? age / shortest : 1);
        b += (goal - b) * (1 - Math.exp(-dt / 420));
        if (goal === 1 && b > 0.995) b = 1;
        el.style.setProperty("--b", b.toFixed(4));
        const n = Math.round(b * 100);
        if (n !== shown) { shown = n; count.textContent = String(n).padStart(3, "0"); }
        // Rest a moment on a full count before the curtain moves.
        if (b === 1) { full ||= now; if (now - full > (still ? 0 : 650)) { opened = now; html.classList.add("is-opening"); el.classList.add("is-open"); } }
      } else {
        const t = Math.min(1, Math.max(0, (now - opened - (still ? 0 : 450)) / (still ? 400 : 1900)));
        if (still) el.style.opacity = String(1 - t);
        else {
          // A soft edge rises from the bottom of the screen to the top.
          const e = ease(t), edge = 130 - e * 130;
          el.style.setProperty("--lift", e.toFixed(4));
          el.style.maskImage = el.style.webkitMaskImage = `linear-gradient(#000 ${(edge - 30).toFixed(2)}%, transparent ${edge.toFixed(2)}%)`;
        }
        if (t === 1) return finish();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); removeEventListener("story:progress", onProgress); el.removeEventListener("wheel", hold); el.removeEventListener("touchmove", hold); };
  }, []);

  if (done) return null;
  return (
    <>
      {/* Runs before the first paint, so the curtain is only there when it is needed. */}
      <script dangerouslySetInnerHTML={{ __html: 'if(!location.hash)document.documentElement.classList.add("is-loading")' }} />
      <div className="loader" ref={root} role="status">
        <span className="sr-only">Loading the Laadli Group website</span>
        <img className="loader-scene" src="/img/night-800.webp" srcSet="/img/night-800.webp 800w, /img/night.webp 1536w" sizes="(max-width: 767px) 260vw, 100vw" alt="" fetchPriority="high" decoding="async" onLoad={(e) => e.currentTarget.classList.add("is-in")} />
        <div className="loader-dark" aria-hidden />
        <div className="loader-veil" aria-hidden />
        <div className="loader-middle" aria-hidden>
          <p className="loader-eyebrow">Vrindavan <span>·</span> since 2010</p>
          <p className="loader-name">{[...NAME].map((c, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{c === " " ? "\u00a0" : c}</span>)}</p>
          <div className="loader-rule">
            <span>Radhe Radhe</span>
            <i />
            <span className="loader-count">000</span>
          </div>
        </div>
      </div>
    </>
  );
}
