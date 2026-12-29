"use client";
import { useEffect, useRef } from "react";
import { preload } from "react-dom";

/** Silent looping hero film. src is the path without its ending: -1080.mp4, -720.mp4 (phones) and .webp (first frame) sit side by side.
    autoPlay is in the HTML itself, so the film starts before the app script has arrived. */
export function HeroFilm({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  preload(`${src}.webp`, { as: "image", fetchPriority: "high" });
  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { v.autoplay = false; v.pause(); return; }
    v.muted = true; // browsers only autoplay muted video
    const play = () => { v.play().catch(() => {}); };
    play();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) play(); else v.pause(); }, { threshold: 0.05 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video key={src} ref={ref} className="pp-hero-img" poster={`${src}.webp`} autoPlay muted loop playsInline preload="auto" aria-label={label}>
      <source src={`${src}-720.mp4`} type="video/mp4" media="(max-width: 767px)" />
      <source src={`${src}-1080.mp4`} type="video/mp4" />
    </video>
  );
}
