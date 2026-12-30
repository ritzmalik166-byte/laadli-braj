"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

let lenis: Lenis | null = null;
const inOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/** Smooth scroll to a page position (instant when reduced motion is on). */
export function scrollToY(y: number, duration = 1.4) {
  if (lenis) lenis.scrollTo(y, { duration, easing: inOut });
  else window.scrollTo(0, y);
}

/*
  Page movement: light smoothing on the wheel, in-page links and reveals.
  A link clicked during the opening story dissolves straight to its section
  (as in the prototype) rather than scrolling through every scene.
*/
export default function Motion() {
  // every page gets its own reveals and scroll links, also after moving between pages in the app
  const path = usePathname();
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    if (!reduce) {
      // The opening story moves at a walking pace: each turn of the wheel counts
      // for less, and a hard spin cannot run far ahead of the picture.
      const PACE = 0.6, AHEAD = 0.22;
      const story = document.getElementById("top");
      lenis = new Lenis({
        lerp: 0.08, wheelMultiplier: 0.95,
        virtualScroll: (d) => {
          if (!lenis || !story || !d.event.type.includes("wheel") || d.event.ctrlKey) return true;
          const end = story.offsetTop + story.offsetHeight - innerHeight;
          if (lenis.scroll > end || (lenis.scroll > end - 2 && d.deltaY > 0)) return true;
          const ahead = lenis.targetScroll - lenis.scroll, most = innerHeight * AHEAD;
          const step = Math.max(Math.min(0, -most - ahead), Math.min(Math.max(0, most - ahead), d.deltaY * PACE));
          // Never exactly 0: Lenis would let go and the browser would scroll by itself.
          if (d.deltaY) d.deltaY = step || Math.sign(d.deltaY) * 0.01;
          return true;
        },
      });
      const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="/#"]');
      const id = a?.getAttribute("href")?.slice(2);
      const el = id && location.pathname === "/" ? document.getElementById(id) : null;
      if (!a || !el) return;
      e.preventDefault();
      if (id === "visit") dispatchEvent(new CustomEvent("visit:prefill", { detail: { community: a.dataset.community, request: a.dataset.request } }));

      const y = el.getBoundingClientRect().top + scrollY;
      const storyEnd = (document.getElementById("top")?.offsetHeight ?? 0) - innerHeight;
      history.pushState(null, "", id === "top" ? "/" : `/#${id}`);
      if (scrollY >= storyEnd && y >= storyEnd) return scrollToY(y, 0.9);

      const go = () => {
        if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
        else window.scrollTo(0, y);
        dispatchEvent(new Event("story:snap"));
      };
      if (document.startViewTransition && !reduce) document.startViewTransition(go);
      else go();
    };
    document.addEventListener("click", onClick);

    // Reveals: hidden by script only, so the page reads fine without it.
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -12% 0px" });
    if (!reduce) document.querySelectorAll("[data-reveal]").forEach((el) => { el.classList.add("will-reveal"); io.observe(el); });

    // Scroll-linked movement. --p runs 0 to 1 as an element rises into view,
    // --pan runs -1 to 1 as a section crosses the screen; the CSS does the rest.
    // Without a script both are unset and everything sits in its final place.
    // Values go only to the elements that move, and only when they change, so a
    // scrolling frame never restyles a whole section.
    type Linked = { to: HTMLElement[]; top: number; h: number; pan: boolean; prop?: string; last: string; soft?: number; aim?: number; now?: number };
    let linked: Linked[] = [], ask = 0, glideRaf = 0, glideAt = 0;
    const write = (it: Linked, v: string) => { if (v !== it.last) { it.last = v; for (const el of it.to) el.style.setProperty(it.prop ?? (it.pan ? "--pan" : "--p"), v); } };
    // The parts near the end of the page glide after the scroll instead of following it exactly,
    // so even a quick flick fills them in slowly. soft is how quickly they catch up, per second.
    const glide = (t: number) => {
      const dt = Math.min(50, t - (glideAt || t)); glideAt = t; glideRaf = 0;
      let moving = false;
      for (const it of linked) {
        if (!it.soft || it.aim === undefined || it.now === undefined) continue;
        it.now += (it.aim - it.now) * (1 - Math.exp(-it.soft * dt / 1000));
        if (Math.abs(it.aim - it.now) < 0.0004) it.now = it.aim; else moving = true;
        write(it, it.now.toFixed(4));
      }
      if (moving) glideRaf = requestAnimationFrame(glide); else glideAt = 0;
    };
    const aimAt = (it: Linked, v: number) => {
      if (!it.soft) return write(it, v.toFixed(4));
      if (it.now === undefined) { it.now = v; write(it, v.toFixed(4)); }
      it.aim = v;
      if (!glideRaf) glideRaf = requestAnimationFrame(glide);
    };
    const link = () => {
      ask = 0;
      for (const it of linked) {
        const { to, top, h, pan } = it;
        const y = top - scrollY;
        if (y > innerHeight * 1.3 || y + h < -innerHeight * 0.3) { if (!pan) aimAt(it, y > 0 ? 0 : 1); continue; }
        // Things near the page's end must still be able to arrive.
        const span = Math.min(innerHeight * 0.62, innerHeight * 0.28 + h * 0.5);
        const v = pan ? (y + h / 2 - innerHeight / 2) / (innerHeight / 2 + h / 2) : (innerHeight * 0.96 - y) / span;
        aimAt(it, Math.min(1, Math.max(pan ? -1 : 0, v)));
      }
    };
    const measure = () => {
      const pageTop = (el: HTMLElement) => { let y = 0; for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) y += e.hasAttribute("data-hold") ? parseFloat(getComputedStyle(e.parentElement!).paddingTop) : e.offsetTop; return y; }; // [data-hold] is sticky: count where it starts, not where it is held
      linked = [...document.querySelectorAll<HTMLElement>("[data-scrub], [data-pan]")].map((el) => {
        const pan = el.hasAttribute("data-pan");
        const old = linked.find((o) => o.to[0] === el && !o.prop);
        return { to: pan ? [...el.querySelectorAll<HTMLElement>(":scope > img, [data-drift]")] : [el], top: pageTop(el), h: el.offsetHeight, pan, last: old?.last ?? "",
          soft: el.matches(".visit-card, .pp-cta") ? 2.5 : undefined, now: old?.now, aim: old?.aim };
      });
      // [data-fill] sections fill in as they rise: --fill runs 0 to 1 on the section itself
      const keep = (el: HTMLElement, p: string) => linked.find((o) => o.to[0] === el && o.prop === p);
      for (const el of document.querySelectorAll<HTMLElement>("[data-fill]")) { const o = keep(el, "--fill"); linked.push({ to: [el], top: pageTop(el), h: el.offsetHeight, pan: false, prop: "--fill", last: o?.last ?? "", soft: 2.2, now: o?.now, aim: o?.aim }); }
      link();
    };
    const onScroll = () => { if (!ask) ask = requestAnimationFrame(link); };
    const sizes = new ResizeObserver(measure);
    if (!reduce) { sizes.observe(document.body); addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", measure); }

    // The footer looks around a little as the mouse moves, like the opening story: it eases after the pointer and settles back when it leaves.
    const foot = document.querySelector<HTMLElement>(".footer");
    let lookRaf = 0, lookAt = 0, lx = 0, ly = 0, ax = 0, ay = 0;
    const look = (t: number) => {
      const dt = Math.min(50, t - (lookAt || t)); lookAt = t;
      const turn = 1 - Math.exp(-dt / 260);
      lx += (ax - lx) * turn; ly += (ay - ly) * turn;
      foot?.style.setProperty("--lx", lx.toFixed(4)); foot?.style.setProperty("--ly", ly.toFixed(4));
      lookRaf = Math.abs(ax - lx) + Math.abs(ay - ly) > 0.001 ? requestAnimationFrame(look) : (lookAt = 0);
    };
    const aim = (x: number, y: number) => { ax = x; ay = y; if (!lookRaf) lookRaf = requestAnimationFrame(look); };
    const onLook = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !foot) return;
      const r = foot.getBoundingClientRect();
      aim(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    };
    const onLeave = () => aim(0, 0);
    if (!reduce && foot) { foot.addEventListener("pointermove", onLook, { passive: true }); foot.addEventListener("pointerleave", onLeave); }

    // Numbers count up once.
    const counts = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      counts.unobserve(en.target);
      en.target.classList.add("is-counting");
      const full = en.target.textContent ?? "", end = parseInt(full, 10), t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, Math.max(0, (t - t0) / 1600));
        en.target.textContent = k < 1 ? `${Math.round(end * (1 - (1 - k) ** 3))}+` : full;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    if (!reduce) document.querySelectorAll("[data-count]").forEach((el) => counts.observe(el));

    return () => {
      cancelAnimationFrame(ask); cancelAnimationFrame(glideRaf); cancelAnimationFrame(lookRaf);
      foot?.removeEventListener("pointermove", onLook); foot?.removeEventListener("pointerleave", onLeave); sizes.disconnect(); counts.disconnect();
      removeEventListener("scroll", onScroll); removeEventListener("resize", measure);
      cancelAnimationFrame(raf); io.disconnect();
      document.removeEventListener("click", onClick);
      lenis?.destroy(); lenis = null;
    };
  }, [path]);
  return null;
}
