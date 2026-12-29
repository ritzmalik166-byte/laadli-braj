"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  // hides while scrolling down, comes back as soon as you scroll up (always shown near the top)
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = scrollY, raf = 0;
    const check = () => {
      raf = 0;
      const y = scrollY, d = y - last;
      if (Math.abs(d) < 6) return;
      setHidden(d > 0 && y > 120);
      last = y;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`header${open ? " is-open" : ""}${hidden && !open ? " is-hidden" : ""}`}>
      <a href="/#top" className="logo" aria-label="Laadli Group, home" onClick={() => setOpen(false)}>
        <img src="/img/emblem.webp" width={40} height={40} alt="" />
        <span>Laadli Group</span>
      </a>
      <nav className="nav" id="menu" aria-label="Main">
        {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
        <a className="nav-call" href={site.phone.href}>{site.phone.display}</a>
      </nav>
      <a className="header-phone" href={site.phone.href}>{site.phone.display}</a>
      <button type="button" className="menu-button" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><i /><i /><i /></button>
    </header>
  );
}
