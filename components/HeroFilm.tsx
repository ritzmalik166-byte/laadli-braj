"use client";
import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";

/** Looping hero film. It starts silent; the button turns its sound on and off. src is the path without its ending: -1080.mp4, -720.mp4 (phones) and .webp (first frame) sit side by side.
    autoPlay is in the HTML itself, so the film starts before the app script has arrived. */
export function HeroFilm({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = useRef(false); // reduced motion: stay on the first frame until the visitor asks for sound
  const [sound, setSound] = useState(false);
  preload(`${src}.webp`, { as: "image", fetchPriority: "high" });
  useEffect(() => {
    const v = ref.current!;
    still.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still.current) { v.autoplay = false; v.pause(); }
    v.muted = true; // browsers only autoplay muted video
    const play = () => { if (!still.current) v.play().catch(() => {}); };
    play();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) play(); else v.pause(); }, { threshold: 0.05 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const toggle = () => {
    const v = ref.current!;
    v.muted = sound;
    if (!sound) { still.current = false; v.play().catch(() => {}); }
  };
  return (
    <>
    <video ref={ref} className="pp-hero-img" poster={`${src}.webp`} autoPlay muted loop playsInline preload="auto" aria-label={label} onVolumeChange={(e) => setSound(!e.currentTarget.muted)}>
      <source src={`${src}-720.mp4`} type="video/mp4" media="(max-width: 767px)" />
      <source src={`${src}-1080.mp4`} type="video/mp4" />
    </video>
    <button type="button" className="film-sound" onClick={toggle} aria-label={sound ? "Turn film sound off" : "Turn film sound on"}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 9.5v5h3.5L12 18.5V5.5L7.5 9.5z" fill="currentColor" />
        {sound ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" /> : <path d="m16 9.5 5 5m0-5-5 5" />}
      </svg>
      <span>{sound ? "Sound on" : "Sound off"}</span>
    </button>
    </>
  );
}
