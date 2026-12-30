"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Words from "./Words";
import Picture from "./Picture";
import PlanParrot from "./PlanParrot";
import { scrollToY } from "./Motion";
import { communities, pins } from "@/lib/site";

const ZOOM = 2.2;
const pond = pins.find((p) => p.name === "Lotus Pond")!;

/** The master plan. It holds still while you scroll through the communities, one tab after another; or choose a community, then select a place to move in closer. */
export default function MasterPlan() {
  const [community, setCommunity] = useState<string>(communities[0]);
  const [pin, setPin] = useState<number | null>(null);
  const near = pin === null ? null : pins[pin];

  const hold = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const shown = useRef(0);
  const quiet = useRef(0); // until then a click is still gliding to its place, so the tabs on the way are not chosen
  // where the hold begins on the page, and how far it lasts
  const stretch = () => {
    const el = hold.current!, section = el.parentElement!;
    return { from: section.getBoundingClientRect().top + scrollY + parseFloat(getComputedStyle(section).paddingTop) - parseFloat(getComputedStyle(el).top), length: track.current!.offsetHeight };
  };
  useEffect(() => {
    const onScroll = () => {
      if (performance.now() < quiet.current) return;
      const { from, length } = stretch();
      const i = Math.min(communities.length - 1, Math.max(0, Math.floor(((scrollY - from) / length) * communities.length)));
      if (i !== shown.current) { shown.current = i; setCommunity(communities[i]); }
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => removeEventListener("scroll", onScroll);
  }, []);
  const choose = (i: number) => {
    shown.current = i; setCommunity(communities[i]); setPin(null);
    const { from, length } = stretch();
    quiet.current = performance.now() + 1000;
    scrollToY(from + (length * (i + 0.5)) / communities.length, 0.8);
  };

  // Bring the chosen place to the middle without showing past the map's edge.
  const shift = (v: number) => Math.min(0, Math.max(100 - 100 * ZOOM, 50 - v * ZOOM));
  const z = near ? ZOOM : 1, tx = near ? shift(near.x) : 0, ty = near ? shift(near.y) : 0;

  return (
    <section className="section plan" id="plan">
      <div ref={hold} className="plan-hold" data-hold>
      <div className="container">
        <div className="head-row">
          <div>
            <h2 data-scrub><Words>Explore the Master Plan</Words></h2>
            <p className="lead">Select a project to explore its indicative layout. Contact our team for approved plans, plot sizes and availability.</p>
          </div>
          <div className="tabs" role="group" aria-label="Community">
            {communities.map((c, i) => (
              <button key={c} type="button" aria-pressed={c === community} onClick={() => choose(i)}>{c.replace("Laadli ", "")}</button>
            ))}
          </div>
        </div>

        <div className="map-hold" data-scrub>
        <div className={`map${near ? " is-near" : ""}`}>
          <div className="map-art" style={{ transform: `translate(${tx}%, ${ty}%) scale(${z})` }}>
            <Picture name="map" alt="Illustrated master plan with homes and avenues around a central lotus pond" sizes="(max-width: 767px) 180vw, 1280px" />
          </div>
          {pins.map((p, i) => {
            const left = tx + p.x * z, top = ty + p.y * z;
            const off = left < 0 || left > 100 || top < 0 || top > 100;
            return (
              <button key={p.name} type="button" className="pin" aria-pressed={i === pin} disabled={off} style={{ left: `${left}%`, top: `${top}%`, "--x": `${left}%` } as CSSProperties} onClick={() => setPin(i === pin ? null : i)}>
                <img src={i === (pin ?? 3) ? "/icons/dot-active.svg" : "/icons/dot.svg"} width={10} height={10} alt="" />
                <span>{p.name}</span>
              </button>
            );
          })}
          {near && <button type="button" className="map-back" onClick={() => setPin(null)}>See the Full Map</button>}
        </div>
        </div>

        <div className="plan-actions">
          <div>
            <a className="btn btn--gold" href="/#visit" data-community={community} data-request="Plot availability">Enquire About Plot Availability</a>
            <a className="btn btn--dark" href="/#visit" data-community={community} data-request="Brochure">Request Brochure</a>
          </div>
          <p>Indicative illustration. Final layout as per approved plans.</p>
        </div>
      </div>
      <PlanParrot community={community} pond={pond} />
      </div>
      <div ref={track} className="plan-track" aria-hidden />
    </section>
  );
}
