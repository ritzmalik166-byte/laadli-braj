"use client";

import { useState, type CSSProperties } from "react";
import Words from "./Words";
import Picture from "./Picture";
import { communities, pins } from "@/lib/site";

const ZOOM = 2.2;

/** The master plan: choose a community, then select a place to move in closer. */
export default function MasterPlan() {
  const [community, setCommunity] = useState<string>(communities[0]);
  const [pin, setPin] = useState<number | null>(null);
  const near = pin === null ? null : pins[pin];

  // Bring the chosen place to the middle without showing past the map's edge.
  const shift = (v: number) => Math.min(0, Math.max(100 - 100 * ZOOM, 50 - v * ZOOM));
  const z = near ? ZOOM : 1, tx = near ? shift(near.x) : 0, ty = near ? shift(near.y) : 0;

  return (
    <section className="section plan" id="plan">
      <div className="container">
        <div className="head-row">
          <div>
            <h2 data-scrub><Words>Explore the Master Plan</Words></h2>
            <p className="lead">Select a project to explore its indicative layout. Contact our team for approved plans, plot sizes and availability.</p>
          </div>
          <div className="tabs" role="group" aria-label="Community">
            {communities.map((c) => (
              <button key={c} type="button" aria-pressed={c === community} onClick={() => { setCommunity(c); setPin(null); }}>{c.replace("Laadli ", "")}</button>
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
    </section>
  );
}
