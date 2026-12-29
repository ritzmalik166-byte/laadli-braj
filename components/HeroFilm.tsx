"use client";
import { useEffect, useRef } from "react";

/** Silent looping hero film. The poster is the film's own first frame, so it opens straight on the film.
    End src with #t=<seconds> to start, and restart, past the opening frames. */
export function HeroFilm({ src, label }: { src: string; label: string }) {
  const [file, start = "0"] = src.split("#t=");
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true; // browsers only autoplay muted video
    const play = () => { v.play().catch(() => {}); };
    play();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) play(); else v.pause(); }, { threshold: 0.05 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} className="pp-hero-img" src={src} poster={file.replace(".mp4", ".webp")} muted loop={start === "0"} playsInline preload="auto" onEnded={(e) => { e.currentTarget.currentTime = Number(start); e.currentTarget.play().catch(() => {}); }} aria-label={label} />;
}
