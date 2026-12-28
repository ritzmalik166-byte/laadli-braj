"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const NAME = "Laadli Group";
const LONGEST = 10000; // a slow connection still gets in; the pictures finish arriving behind it
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/*
  The opening curtain: first light over the Yamuna. Braj wakes before dawn,
  so the page opens on the hour before the first scene: river mist, and the
  ghats coming through it as the grove's pictures really load (Story reports
  them through "story:progress"). The name sets letter by letter, the hour
  turns from before dawn to first light, and a counter keeps honest time.
  Then the mist lifts away upwards into the morning of the first scene.
  Without a script it never shows; see .loader in story.css.
*/
const HOURS = [[0, "Before dawn"], [0.4, "First light"], [0.86, "Radhe Radhe"]] as const;
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current!, html = document.documentElement;
    const count = el.querySelector<HTMLElement>(".loader-count")!;
    const hour = el.querySelector<HTMLElement>(".loader-hour")!;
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
    let loaded = 0, b = 0, raf = 0, start = 0, last = 0, full = 0, opened = 0, shown = -1, said = 0;
    const onProgress = (e: Event) => { loaded = Math.max(loaded, (e as CustomEvent<number>).detail); };
    const hold = (e: Event) => { e.preventDefault(); e.stopPropagation(); };
    addEventListener("story:progress", onProgress);
    el.addEventListener("wheel", hold, { passive: false });
    el.addEventListener("touchmove", hold, { passive: false });

    const tick = (now: number) => {
      start ||= now;
      const dt = Math.min(50, now - (last || now)), age = now - start;
      last = now;
      if (!opened) {
        const goal = age > LONGEST ? 1 : Math.min(loaded, shortest ? age / shortest : 1);
        b += (goal - b) * (1 - Math.exp(-dt / 420));
        if (goal === 1 && b > 0.995) b = 1;
        el.style.setProperty("--b", b.toFixed(4));
        const n = Math.round(b * 100);
        if (n !== shown) { shown = n; count.textContent = String(n).padStart(3, "0"); }
        // The hour changes with a soft cross-fade.
        const h = HOURS.findLastIndex(([at]) => b >= at);
        if (h !== said) { said = h; hour.classList.add("is-changing"); setTimeout(() => { hour.textContent = HOURS[h][1]; hour.classList.remove("is-changing"); }, 450); }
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
        <img className="loader-scene" src="/art/sky.webp" alt="" fetchPriority="high" decoding="async" onLoad={(e) => e.currentTarget.classList.add("is-in")} />
        <div className="loader-mist" aria-hidden><i /><i /></div>
        <div className="loader-veil" aria-hidden />
        <div className="loader-middle" aria-hidden>
          <p className="loader-eyebrow">Vrindavan <span>·</span> since 2010</p>
          <p className="loader-name">{[...NAME].map((c, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{c === " " ? "\u00a0" : c}</span>)}</p>
          <div className="loader-rule">
            <span className="loader-hour">{HOURS[0][1]}</span>
            <i />
            <span className="loader-count">000</span>
          </div>
        </div>
      </div>
    </>
  );
}
