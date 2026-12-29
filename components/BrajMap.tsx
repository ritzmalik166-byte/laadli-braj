"use client";

import { scrollToY } from "@/components/Motion";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Words from "@/components/Words";
import { site } from "@/lib/site";

/*
  Location: a hand-drawn map of Braj, north at the top. Places sit in their true
  directions from each other but not to scale. Choosing one, on the map or in the
  list, lays a garland of marigolds along the road to it.
*/
const INK = "#5d4630", MARBLE = "#fffaf0", SHADE = "#e6d6b6", STONE = "#c47a50", STONE_DARK = "#994f30", GOLD = "#d3a344";
const HOME = [120, 300];

// Pins: Laadli Group from its own Google Maps listing, landmarks from Wikipedia and OpenStreetMap.
const HOME_PIN = "27.5724625,77.6505469";
const route = (find: string) => `https://www.google.com/maps/dir/?api=1&origin=${HOME_PIN}&destination=${encodeURIComponent(find)}`;

/** A curved temple spire standing on (x, y), with ribs, finial and flag. */
function Spire({ x, y, w, h, fill = MARBLE, line = INK, flag }: { x: number; y: number; w: number; h: number; fill?: string; line?: string; flag?: string }) {
  const r = w / 2;
  const curve = (k: number) => `M${-r * k} 0C${-r * k} ${-h * 0.5} ${-r * 0.42 * k} ${-h * 0.82} 0 ${-h}C${r * 0.42 * k} ${-h * 0.82} ${r * k} ${-h * 0.5} ${r * k} 0`;
  return (
    <g transform={`translate(${x} ${y})`} stroke={line} strokeWidth="1.3" strokeLinejoin="round">
      <path d={`${curve(1)}Z`} fill={fill} />
      <path d={`M0 0V${-h}C${r * 0.42} ${-h * 0.82} ${r} ${-h * 0.5} ${r} 0Z`} fill={INK} opacity=".12" stroke="none" />
      <path d={curve(0.62)} fill="none" opacity=".6" /><path d={curve(0.26)} fill="none" opacity=".6" />
      <ellipse cy={-h} rx={Math.max(3, w * 0.13)} ry="2.4" fill={GOLD} /><path d={`M0 ${-h - 2}V${-h - 11}`} stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" />
      {flag && <path className="bm-flag" d={`M0 ${-h - 22}L15 ${-h - 18} 0 ${-h - 13}Z M0 ${-h - 9}V${-h - 23}`} fill={flag} strokeWidth="1" />}
    </g>
  );
}
const Dome = ({ x, y, w, h, fill = MARBLE }: { x: number; y: number; w: number; h: number; fill?: string }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth="1.3"><path d={`M${-w / 2} 0C${-w * 0.66} ${-h * 0.55} ${-w * 0.2} ${-h * 0.8} 0 ${-h}C${w * 0.2} ${-h * 0.8} ${w * 0.66} ${-h * 0.55} ${w / 2} 0Z`} fill={fill} /><path d={`M0 ${-h}v-9`} stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" /></g>
);
const Arch = ({ x, y, w, h, fill = "#7a4a2b" }: { x: number; y: number; w: number; h: number; fill?: string }) => (
  <path d={`M${x - w / 2} ${y}v${-h * 0.55}q0 ${-h * 0.28} ${w / 2} ${-h * 0.45}q${w / 2} ${h * 0.17} ${w / 2} ${h * 0.45}v${h * 0.55}z`} fill={fill} stroke={INK} strokeWidth="1" />
);
const Block = ({ x, y, w, h, fill = MARBLE }: { x: number; y: number; w: number; h: number; fill?: string }) => <path d={`M${x} ${y}h${w}v${-h}h${-w}z`} fill={fill} stroke={INK} strokeWidth="1.3" />;
const Tree = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy="1" rx="19" ry="3.5" fill="#50633f" opacity=".25" />
    <path d="M-3 0C-1-10-2-16-5-24H5C2-16 1-10 3 0Z" fill="#7b5a3a" />
    <g className="bm-sway" style={{ animationDelay: `${-((x * 7 + y * 3) % 50) / 10}s` }}>
    <path d="M0-62C12-66 20-56 18-48 28-44 27-28 16-26 10-18-10-18-16-26-27-28-28-44-18-48-20-56-12-66 0-62Z" fill="#567a55" stroke="#38573f" strokeWidth="1.2" />
    <path d="M-12-46q6-7 12 0M2-52q6-6 11 1M-15-32q6-6 12 0M3-34q6-6 12 0" fill="none" stroke="#a9bf83" strokeWidth="1.6" strokeLinecap="round" />
    <g fill="#eeb24a"><circle cx="-9" cy="-38" r="2.5" /><circle cx="8" cy="-43" r="2.5" /><circle cx="1" cy="-27" r="2.5" /><circle cx="-3" cy="-55" r="2.5" /></g>
    </g>
  </g>
);

type Place = { name: string; note: string; address: string; find: string; x: number; y: number; road: string; art: ReactNode };
const places: Place[] = [
  {
    name: "Prem Mandir", note: "The white marble temple of Radha Krishna and Sita Ram, lit up every evening.", address: "Raman Reti, Vrindavan, Uttar Pradesh 281121", find: "27.5724569,77.6724919", x: 250, y: 262, road: "M120 300C165 345 225 345 250 298",
    art: <><Block x={-52} y={0} w={104} h={9} fill={SHADE} /><Block x={-43} y={-9} w={86} h={24} /><Spire x={-32} y={-33} w={22} h={28} /><Spire x={32} y={-33} w={22} h={28} /><Spire x={0} y={-33} w={42} h={66} flag="#e39a2d" /><Arch x={0} y={-9} w={15} h={24} /><Arch x={-26} y={-9} w={10} h={16} /><Arch x={26} y={-9} w={10} h={16} /></>,
  },
  {
    name: "ISKCON Vrindavan", note: "Sri Krishna Balaram Mandir at Raman Reti, known for its kirtan.", address: "Bhaktivedanta Swami Marg, Raman Reti, Vrindavan, Uttar Pradesh 281121", find: "27.5724195,77.6777528", x: 345, y: 82, road: "M120 300C95 190 190 110 292 90",
    art: <><Block x={-52} y={0} w={104} h={8} fill={SHADE} /><Block x={-45} y={-8} w={90} h={28} /><Block x={-15} y={-36} w={30} h={10} /><Dome x={-32} y={-36} w={22} h={22} /><Dome x={32} y={-36} w={22} h={22} /><Dome x={0} y={-46} w={30} h={30} /><Arch x={0} y={-8} w={16} h={26} /><Arch x={-28} y={-8} w={12} h={19} /><Arch x={28} y={-8} w={12} h={19} /></>,
  },
  {
    name: "Banke Bihari Temple", note: "The most loved darshan of old Vrindavan, reached through its bazaar lanes.", address: "Banke Bihari Colony, Vrindavan, Uttar Pradesh 281121", find: "27.57976,77.69051", x: 424, y: 222, road: "M120 300C200 380 390 370 424 258",
    art: <><Block x={-48} y={0} w={96} h={8} fill={SHADE} /><Block x={-42} y={-8} w={84} h={32} fill="#eec77e" /><Block x={-30} y={-40} w={60} h={17} fill="#e4b768" /><Dome x={-34} y={-40} w={15} h={16} fill={STONE} /><Dome x={34} y={-40} w={15} h={16} fill={STONE} /><Dome x={0} y={-57} w={26} h={20} fill={STONE} /><Arch x={0} y={-8} w={17} h={27} /><Arch x={-27} y={-8} w={13} h={20} /><Arch x={27} y={-8} w={13} h={20} />{[-20, 0, 20].map((x) => <Arch key={x} x={x} y={-42} w={9} h={11} />)}</>,
  },
  {
    name: "Shri Krishna Janmabhoomi", note: "The birthplace of Shri Krishna, in the heart of Mathura.", address: "Near Deeg Gate, Mathura, Uttar Pradesh 281001", find: "27.504757,77.669699", x: 270, y: 478, road: "M120 300C95 390 130 462 214 476",
    art: <><Block x={-56} y={0} w={112} h={9} fill={SHADE} /><Block x={-48} y={-9} w={96} h={27} fill={STONE} /><Spire x={-33} y={-36} w={24} h={34} fill={STONE} line={STONE_DARK} /><Dome x={34} y={-36} w={24} h={22} fill="#e9b79a" /><Spire x={0} y={-36} w={40} h={62} fill={STONE} line={STONE_DARK} flag="#e8862a" /><Arch x={0} y={-9} w={16} h={26} fill="#4d2416" /><Arch x={-30} y={-9} w={12} h={18} fill="#4d2416" /><Arch x={30} y={-9} w={12} h={18} fill="#4d2416" /></>,
  },
  {
    name: "Mathura Junction", note: "The main railway station for Braj, for trains from Delhi and beyond.", address: "Mathura, Uttar Pradesh 281001. Station code MTJ", find: "27.480112,77.673759", x: 400, y: 636, road: "M120 300C60 430 110 625 338 634",
    art: <><Block x={-60} y={-4} w={120} h={28} fill="#e9cfa2" /><Block x={-19} y={-32} w={38} h={15} fill="#e9cfa2" /><circle cx="0" cy="-39" r="5.5" fill={MARBLE} stroke={INK} /><path d="M0-42.500v3.500l2.5 1.5" stroke={INK} fill="none" /><Dome x={0} y={-47} w={26} h={15} fill={STONE} />{[-46, -31, 31, 46].map((x) => <Arch key={x} x={x} y={-4} w={10} h={18} />)}<Arch x={0} y={-4} w={17} h={23} /><path d="M-66 1H66M-66 6H66" stroke={INK} strokeWidth="1.6" /><path d="M-62 1v5M-50 1v5M-38 1v5M-26 1v5M-14 1v5M-2 1v5M10 1v5M22 1v5M34 1v5M46 1v5M58 1v5" stroke={INK} strokeWidth="1.6" /></>,
  },
  {
    name: "Yamuna Expressway", note: "The fast road north to Delhi NCR and south to Agra.", address: "Mant toll plaza on the expressway, near Mathura", find: "Mant Toll Plaza, Yamuna Expressway", x: 643, y: 330, road: "M120 300C240 420 500 430 652 340",
    art: <><path d="M-34 0V-44M34 0V-44" stroke={INK} strokeWidth="5" /><path d="M-42-42H42V-60H-42Z" fill="#1d5a5a" stroke={INK} strokeWidth="1.3" /><path d="M-32-51H20M14-56l7 5-7 5" fill="none" stroke={MARBLE} strokeWidth="2.2" /></>,
  },
];

const home = { name: "Laadli Group", address: "Near Omaxe Eternity, Omaxe–Chandrodaya Temple Road, Vrindavan, Uttar Pradesh 281121", find: HOME_PIN, x: HOME[0], y: HOME[1] + 36 };

/** The small card that opens beside a place: the real pin on Google Maps, its address and the way there. */
function Pinned({ spot, link, linkText, onClose }: { spot: Omit<typeof home, "x" | "y"> & { x: number; y: number }; link: string; linkText: string; onClose: () => void }) {
  const above = spot.y > 400, x = `${(spot.x / 760) * 100}%`, y = ((spot.y + 120) / 860) * 100;
  const edge: CSSProperties = above ? { bottom: `${100 - y + 12}%` } : { top: `calc(${y}% + 40px)` };
  return (
    <>
      <i className="bm-tip" data-above={above || undefined} style={{ left: x, ...edge }} aria-hidden />
      <div className="bm-pop" role="dialog" aria-label={`Location of ${spot.name}`} data-above={above || undefined} style={{ "--x": x, ...edge } as CSSProperties}>
        <div className="bm-pop-map"><span>Loading map</span><iframe key={spot.name} title={`${spot.name} on Google Maps`} src={`https://www.google.com/maps?q=${encodeURIComponent(spot.find)}&z=16&output=embed`} referrerPolicy="no-referrer-when-downgrade" /></div>
        <div className="bm-pop-text"><strong>{spot.name}</strong><p>{spot.address}</p><a className="link" href={link} target="_blank" rel="noopener noreferrer">{linkText}</a></div>
        <button type="button" className="bm-pop-close" aria-label="Close" onClick={onClose}><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden><path d="M2 2l12 12M14 2 2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></button>
      </div>
    </>
  );
}

const FRAME = "M20 722V74C20 38 58 20 98 28 104-16 158-38 206-22 224-62 278-74 314-54 334-84 362-88 380-112 398-88 426-84 446-54 482-74 536-62 554-22 602-38 656-16 662 28 702 20 740 38 740 74V722Z";
const RIVER = "M468-90C430-10 520 30 536 105 548 195 520 250 530 340 544 420 604 470 566 560 540 625 566 690 580 750";
const HIGHWAY = "M652-60C640 60 678 200 664 330 650 460 690 600 676 750";

export default function BrajMap() {
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState<number | "home" | null>(null);
  const sheet = useRef<HTMLDivElement>(null);
  // The route is drawn first, slowly, from home to the place; only then does its map card open.
  const [run, setRun] = useState(0);
  const wait = useRef(0);
  const show = (i: number) => {
    clearTimeout(wait.current); setOpen(null); setAt(i); setRun((r) => r + 1);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    wait.current = window.setTimeout(() => setOpen(i), still ? 0 : 2300);
  };
  useEffect(() => () => clearTimeout(wait.current), []);
  // Escape, or a click anywhere off the card, puts it away.
  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (sheet.current?.querySelector(".bm-pop")?.contains(document.activeElement)) sheet.current.querySelector<HTMLElement>(open === "home" ? ".bm-home" : '.bm-place[aria-pressed="true"]')?.focus();
      setOpen(null);
    };
    const away = (e: PointerEvent) => { if (!(e.target as Element).closest(".bm-pop, .bm-place, .bm-home, .bm-list")) setOpen(null); };
    addEventListener("keydown", key); addEventListener("pointerdown", away);
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", away); };
  }, [open]);
  // Bring the card into view when it opens under the header or off the screen.
  useEffect(() => {
    const card = open === null ? null : sheet.current?.querySelector<HTMLElement>(".bm-pop");
    if (!card) return;
    const top = sheet.current!.getBoundingClientRect().top + card.offsetTop, bottom = top + card.offsetHeight;
    const head = (document.querySelector("header")?.offsetHeight ?? 0) + 14;
    const by = top < head ? top - head : Math.max(0, Math.min(bottom + 14 - innerHeight, top - head));
    if (by) scrollToY(scrollY + by, 0.8);
  }, [open]);
  const map = useRef<SVGSVGElement>(null);
  // The map lives only while it is on screen, and rests when less motion is asked for.
  useEffect(() => {
    const svg = map.current!;
    svg.pauseAnimations();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      svg.toggleAttribute("data-live", e.isIntersecting);
      if (e.isIntersecting) svg.unpauseAnimations(); else svg.pauseAnimations();
    });
    io.observe(svg);
    return () => io.disconnect();
  }, []);
  return (
    <div className="container location-row">
      <figure className="bm" data-scrub>
        <div ref={sheet} className="bm-sheet">
          <svg className="bm-shadow" viewBox="0 -120 760 860" aria-hidden><path d={FRAME} fill="#40300f" /></svg>
          <svg ref={map} viewBox="0 -120 760 860" aria-hidden>
            <defs>
              <clipPath id="bm-in"><path d={FRAME} /></clipPath>
              <path id="bm-river" d={RIVER} /><path id="bm-highway" d={HIGHWAY} />
              <radialGradient id="bm-wash"><stop stopColor="#a9bd84" stopOpacity=".55" /><stop offset="1" stopColor="#a9bd84" stopOpacity="0" /></radialGradient>
            </defs>
            <path d={FRAME} fill="#f8edd2" />
            <path d={FRAME} fill="none" stroke="#a4432c" strokeWidth="1.8" transform="translate(380 305) scale(.968 .973) translate(-380 -305)" />
            <g clipPath="url(#bm-in)">
              <g fill="url(#bm-wash)"><ellipse cx="280" cy="190" rx="290" ry="190" /><ellipse cx="330" cy="560" rx="300" ry="170" /><ellipse cx="700" cy="520" rx="150" ry="210" /></g>
              <g fill="none" strokeLinecap="round">
                <path d={RIVER} stroke="#c9b27c" strokeWidth="50" opacity=".5" /><path d={RIVER} stroke="#5f9ea0" strokeWidth="40" /><path d={RIVER} stroke="#8cc0ba" strokeWidth="30" />
                <g className="bm-water" stroke="#e6f3ea" strokeWidth="1.8" strokeDasharray="22 26"><path d={RIVER} transform="translate(-8 0)" /><path d={RIVER} transform="translate(7 0)" strokeDashoffset="24" /></g>
                <path d={HIGHWAY} stroke={INK} strokeWidth="27" /><path d={HIGHWAY} stroke="#8b8172" strokeWidth="23" /><path d={HIGHWAY} stroke={MARBLE} strokeWidth="2" strokeDasharray="12 11" />
                {places.map((p) => <path key={p.name} d={p.road} stroke="#b99a63" strokeWidth="11" />)}
                {places.map((p) => <path key={p.name} d={p.road} stroke="#f3dfb2" strokeWidth="8" />)}
              </g>
              {/* boats drift down the river and under the bridge */}
              {[0, -31].map((begin) => (
                <g key={begin}>
                  <g className="bm-bob"><path d="M-20-3C-12 9 12 9 20-5 10-1-10 0-20-3Z" fill="#8a5630" stroke={INK} strokeWidth="1.2" /><path d="M-1-1V-22C9-21 14-13 15-3Z" fill={begin ? "#b8452f" : "#e39a2d"} stroke={INK} /></g>
                  <animateMotion dur="62s" begin={`${begin}s`} repeatCount="indefinite"><mpath href="#bm-river" /></animateMotion>
                </g>
              ))}
              {/* cars keep left: north to Delhi, south to Agra */}
              {[["#b8452f", 0, true], ["#f4ead2", -9, true], ["#2f6f86", -3, false], ["#d99a35", -13, false]].map(([fill, begin, north]) => (
                <g key={`${fill}`}>
                  <g transform="translate(0 -6)" stroke={INK} strokeWidth="1"><rect x="-8" y="-4" width="16" height="8" rx="2.5" fill={`${fill}`} /><path d="M3-3v6M-4-3v6" /></g>
                  <animateMotion dur="19s" begin={`${begin}s`} repeatCount="indefinite" rotate={north ? "auto-reverse" : "auto"} keyPoints={north ? "1;0" : "0;1"} keyTimes="0;1" calcMode="linear"><mpath href="#bm-highway" /></animateMotion>
                </g>
              ))}
              {/* the bridge over the Yamuna */}
              <g transform="translate(536 388) rotate(-17)" stroke={INK} strokeWidth="1.5"><path d="M-32-9H32M-32 9H32" strokeWidth="4" stroke={STONE} /><path d="M-32-13H32M-32 13H32M-24-13v5M-8-13v5M8-13v5M24-13v5M-24 8v5M-8 8v5M8 8v5M24 8v5" fill="none" /></g>
              <mask id="bm-reveal" maskUnits="userSpaceOnUse" x="0" y="-120" width="760" height="860"><path key={`${at}-${run}`} className="bm-lay" d={places[at].road} pathLength="1" fill="none" stroke="#fff" strokeWidth="24" /></mask>
              <g mask="url(#bm-reveal)" fill="none" strokeLinecap="round"><path d={places[at].road} stroke="#c9581a" strokeWidth="13" strokeDasharray="0 11.5" /><path d={places[at].road} stroke="#f39a25" strokeWidth="10" strokeDasharray="0 11.5" /><path d={places[at].road} stroke="#ffd467" strokeWidth="4" strokeDasharray="0 11.5" /></g>
              {[[190, 84, 0.9], [66, 196, 1], [56, 476, 1.05], [58, 566, 0.7], [292, 590, 0.9], [440, 455, 0.9], [510, 708, 0.8], [598, 196, 0.9], [612, 600, 0.9], [706, 470, 0.7], [704, 200, 0.7], [350, 432, 0.7], [232, 700, 0.9], [706, 650, 0.75], [160, 170, 0.65]].map(([x, y, s]) => <Tree key={`${x}-${y}`} x={x} y={y} s={s} />)}
              <g className="bm-type"><text x="332" y="-12" textAnchor="middle">Vrindavan</text><text x="446" y="536" textAnchor="middle">Mathura</text></g>
              <text className="bm-small bm-yamuna" dy="6"><textPath href="#bm-river" startOffset="67%">Yamuna</textPath></text>
              <g className="bm-small"><text x="636" y="66" textAnchor="end">Delhi</text><text x="658" y="700" textAnchor="end">Agra</text></g>
              <g transform="translate(76 652)" stroke={INK} strokeWidth="1.2"><circle r="25" fill="#f8edd2" /><g className="bm-needle"><path d="M0-21 6 0 0 21-6 0Z" fill={GOLD} /><path d="M0-21 6 0H-6Z" fill="#a4432c" /></g><path d="M-21 0h9M12 0h9" /><text y="-31" textAnchor="middle" stroke="none" className="bm-small">N</text></g>
            </g>
            <path d={FRAME} fill="none" stroke="#8a6428" strokeWidth="9" /><path d={FRAME} fill="none" stroke="#e0bd74" strokeWidth="5" />
            {places.map((p, i) => <g key={p.name} transform={`translate(${p.x} ${p.y})`}><g className="bm-art" data-on={i === at || undefined} style={{ "--i": i } as CSSProperties}>{p.art}</g></g>)}
            {/* parrots crossing towards the river */}
            <g clipPath="url(#bm-in)"><g className="bm-birds">{[[0, 0, 1], [-34, 16, 0.85], [-30, -20, 0.8], [-66, 4, 0.7]].map(([x, y, k], i) => (
              <g key={i} transform={`translate(${x} ${y}) scale(${k})`} stroke="#28502f" strokeWidth=".9" strokeLinejoin="round">
                <path d="M-20 3C-10 0-4-4 4-4 9-4 11-1 9 1 4 5-6 4-20 3Z" fill="#5fa04a" /><path d="M9-2l5 1-4 3Z" fill="#c43c2c" />
                <path className="bm-wing" style={{ animationDelay: `${-i * 0.17}s` }} d="M4-3C0-14-8-19-15-19-13-11-9-5-4-2Z" fill="#3f7d3c" />
              </g>
            ))}</g></g>
          </svg>
          <button type="button" className="bm-home" aria-label="Show the location of Laadli Group" onClick={() => setOpen("home")} style={{ left: `${(HOME[0] / 760) * 100}%`, top: `${((HOME[1] + 120) / 860) * 100}%` }}><img src="/img/centre.webp" alt="" loading="lazy" /><span>Laadli Group</span></button>
          {places.map((p, i) => (
            <button key={p.name} type="button" className="bm-place" aria-pressed={i === at} aria-haspopup="dialog" onClick={() => show(i)} style={{ left: `${(p.x / 760) * 100}%`, top: `${((p.y + 120) / 860) * 100}%` }}><span>{p.name}</span></button>
          ))}
          {open === "home" && <Pinned spot={home} link={site.directions} linkText="Get Directions" onClose={() => setOpen(null)} />}
          {typeof open === "number" && <Pinned key={open} spot={places[open]} link={route(places[open].find)} linkText="See the Route" onClose={() => setOpen(null)} />}
        </div>
        <figcaption>Illustrated Map, Not to Scale</figcaption>
      </figure>
      <div className="location-text">
        <h2 data-scrub><Words>Close to the Temples, Connected to the Capital</Words></h2>
        <p className="location-lead">Vrindavan and Mathura enjoy convenient connectivity to Delhi NCR and Agra via the Yamuna Expressway. Choose a place to see the way there.</p>
        <ul className="bm-list">
          {places.map((p, i) => (
            <li key={p.name} data-on={i === at || undefined}>
              <button type="button" aria-expanded={i === at} onClick={() => show(i)}>{p.name}</button>
              <div className="bm-more" inert={i !== at}><div><p>{p.note}</p><a className="link" href={route(p.find)} target="_blank" rel="noopener noreferrer" aria-label={`Route to ${p.name} (opens Google Maps)`}>See the Route</a></div></div>
            </li>
          ))}
        </ul>
        <a className="btn btn--primary" href={site.directions} target="_blank" rel="noopener noreferrer">Get Directions to Laadli Group</a>
      </div>
    </div>
  );
}
