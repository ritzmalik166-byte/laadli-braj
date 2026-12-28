"use client";

import { useRef, useState, type CSSProperties } from "react";
import Picture from "./Picture";
import { Close } from "./Icons";
import { amenities } from "@/lib/site";

/** Arched panels that open on hover or focus. Selecting one shows the full picture. */
export default function Amenities() {
  const [open, setOpen] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const a = amenities[open];

  return (
    <>
      <div className="panels" data-scrub>
        {amenities.map((x, i) => (
          <button key={x.name} type="button" className={`panel${i === open ? " is-open" : ""}`} style={{ "--i": i } as CSSProperties}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)} onFocus={() => setOpen(i)}
            onClick={() => { setOpen(i); dialog.current?.showModal(); }}>
            <span className="panel-pic"><Picture name={x.image} alt="" sizes="(max-width: 767px) 76vw, 464px" /></span>
            <span className="panel-name">{x.name}</span>
            <span className="panel-text">{x.text}</span>
          </button>
        ))}
      </div>
      <dialog className="viewer" ref={dialog} aria-labelledby="viewer-title" data-lenis-prevent onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
        <div className="viewer-in">
          <Picture name={a.image} alt={`Illustration of the ${a.name.toLowerCase()}`} sizes="(max-width: 767px) 100vw, 480px" />
          <div>
            <h3 id="viewer-title">{a.name}</h3>
            <p>{a.text}</p>
            <a className="btn btn--primary" href="/#visit" onClick={() => dialog.current?.close()}>Book a Site Visit</a>
            <small>Artistic rendering.</small>
          </div>
          <button type="button" className="viewer-close" aria-label="Close" onClick={() => dialog.current?.close()}><Close /></button>
        </div>
      </dialog>
    </>
  );
}
