"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`header${open ? " is-open" : ""}`}>
      <a href="/#top" className="logo" aria-label="Laadli Group, home" onClick={() => setOpen(false)}>
        <img src="/img/emblem.webp" width={40} height={40} alt="" />
        <span>Laadli Group</span>
      </a>
      <nav className="nav" id="menu" aria-label="Main">
        {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
        <a className="nav-call" href={site.phone.href}>{site.phone.display}</a>
      </nav>
      <a className="header-phone" href={site.phone.href}>{site.phone.display}</a>
      <button type="button" className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
    </header>
  );
}
