"use client";
import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";

/** Button that opens the full walkthrough video in a popup. The popup grows out of the button and shrinks back into it.
    The video is only requested once the popup is opened. */
export function Walkthrough({ src, poster, name, className }: { src: string; poster: string; name: string; className: string }) {
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const others = useRef<{ v: HTMLVideoElement; playing: boolean; muted: boolean }[]>([]); // the page's own films, as they were before the popup
  const [from, setFrom] = useState<CSSProperties | null>(null);

  const open = () => {
    const r = button.current!.getBoundingClientRect();
    flushSync(() => setFrom({ "--fx": `${r.left + r.width / 2 - innerWidth / 2}px`, "--fy": `${r.top + r.height / 2 - innerHeight / 2}px` } as CSSProperties));
    others.current = [...document.querySelectorAll("video")].filter((v) => v !== video.current).map((v) => ({ v, playing: !v.paused, muted: v.muted }));
    // Muted as well as paused: the hero film can start itself again (e.g. when the phone is turned), and two sounds must never mix.
    others.current.forEach(({ v }) => { v.muted = true; v.pause(); });
    dialog.current!.showModal();
    video.current!.play().catch(() => {}); // if the browser refuses, the controls are there
  };
  const close = () => dialog.current!.close();
  const closed = () => {
    video.current?.pause();
    others.current.forEach(({ v, playing, muted }) => { v.muted = muted; if (playing) v.play().catch(() => {}); });
    others.current = [];
  };

  return (
    <>
      <button ref={button} type="button" className={`${className} wfilm-open`} aria-haspopup="dialog" onClick={open}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l10.6-6.8a.8.8 0 0 0 0-1.4L9.2 4.5a.8.8 0 0 0-1.2.7z" /></svg>
        Explore Full Walkthrough
      </button>
      <dialog ref={dialog} className="wfilm" style={from ?? undefined} aria-label={`${name} full walkthrough video`} data-lenis-prevent onClose={closed} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <button type="button" className="wfilm-close" aria-label="Close video" onClick={close}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
        {from && <video ref={video} src={src} poster={poster} controls playsInline preload="auto" />}
      </dialog>
    </>
  );
}
