"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const SHORTEST = 1750, LONGEST = 3000; // the grove opens in between, once its pictures are decoded

/** Every petal turns about the lotus's base: [width, height, then its angle as a bud, opening, in bloom]. */
const PETALS = [
  [88.113, 176, -4.68, -42.9, -78], [88.113, 176, 4.68, 42.9, 78],
  [96.123, 186, -3.12, -28.6, -52], [96.123, 186, 3.12, 28.6, 52],
  [101.463, 194, -1.56, -14.3, -26], [101.463, 194, 1.56, 14.3, 26],
  [80.103, 128, -3.72, -34.1, -62], [80.103, 128, 3.72, 34.1, 62],
  [85.443, 142, -2.04, -18.7, -34], [85.443, 142, 2.04, 18.7, 34],
  [93.453, 156, 0, 0, 0],
] as const;

/*
  The opening, after the Figma preloader (217:624 onwards): a lotus bud opens
  petal by petal while rings spread on the water, the logo fades in under it,
  and the grove's own layers slide into place around it, so there is no cut
  between this and the first scene. The steps are written on <html> as
  data-bloom and then .is-opening; see "The opening" in story.css. The browser
  animates it on its own, and Story starts its heavy work only at "loader:done".
*/
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current!, html = document.documentElement;
    const finish = () => { html.classList.remove("is-loading", "is-opening"); delete html.dataset.bloom; setDone(true); dispatchEvent(new Event("loader:done")); };
    // Someone arriving at a section, or part-way down, goes straight there.
    if (location.hash || scrollY > innerHeight / 2) { finish(); return; }

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer = 0, raf = 0, dead = false;
    const after = (ms: number, next: () => void) => { timer = window.setTimeout(next, ms); };
    const hold = (e: Event) => { e.preventDefault(); e.stopPropagation(); };
    el.addEventListener("wheel", hold, { passive: false });
    el.addEventListener("touchmove", hold, { passive: false });

    const open = () => { html.classList.add("is-opening"); after(still ? 400 : 1450, finish); };
    const bloom = () => {
      html.dataset.bloom = "";
      const from = performance.now();
      const pictures = [...document.querySelectorAll<HTMLImageElement>(".story-art img:not([loading=lazy])")].map((i) => i.decode().catch(() => {}));
      Promise.race([Promise.all(pictures), new Promise((r) => setTimeout(r, LONGEST))]).then(() => {
        if (!dead) after(Math.max(0, (still ? 900 : SHORTEST) - (performance.now() - from)), open);
      });
    };
    // Two frames for the page to settle, so the first movement is not cut short.
    raf = requestAnimationFrame(() => { raf = requestAnimationFrame(bloom); });

    return () => { dead = true; cancelAnimationFrame(raf); clearTimeout(timer); el.removeEventListener("wheel", hold); el.removeEventListener("touchmove", hold); };
  }, []);

  if (done) return null;
  return (
    <>
      {/* Runs before the first paint, so the opening is only there when it is needed. */}
      <script dangerouslySetInnerHTML={{ __html: 'if(!location.hash)document.documentElement.classList.add("is-loading")' }} />
      <div className="loader" ref={root} role="status">
        <span className="sr-only">Loading the Laadli Group website</span>
        <div className="loader-lotus" aria-hidden>
          <img className="loader-glow" src="/loader/glow.svg" alt="" />
          {[1, 2, 3].map((n) => <img key={n} className={`loader-ripple loader-ripple--${n}`} src={`/loader/ripple-${n}.svg`} alt="" />)}
          {PETALS.map(([w, h, a, b, c], i) => (
            <img key={i} className="loader-petal" src={`/loader/petal-${i + 1}.svg`} alt="" style={{ "--w": w, "--h": h, "--a1": `${a}deg`, "--a2": `${b}deg`, "--a3": `${c}deg` } as CSSProperties} />
          ))}
          <img className="loader-logo" src="/loader/logo.webp" width={690} height={353} alt="" />
          <div className="loader-line"><i /></div>
        </div>
      </div>
    </>
  );
}
