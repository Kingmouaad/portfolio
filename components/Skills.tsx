"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Tech from "@/components/Tech";
import { me } from "@/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// One symbol per area, in the order of me.skills, each with the movement that explains it.
type Art = [React.ReactNode, (tl: gsap.core.Timeline, q: (s: string) => Element[], at: string) => void];
// immediateRender: false keeps every symbol complete until its turn comes
const later = { immediateRender: false };
const draw = { ...later, strokeDashoffset: 1, duration: 0.6, ease: "power2.out" };
const arts: Art[] = [
  [ // data: layers drop into a database
    <>{[42, 31, 20].map((y) => <path key={y} className="a" d={`M14 ${y}v7c0 3.5 8 6 18 6s18-2.500 18-6v-7M14 ${y}c0-3.500 8-6 18-6s18 2.500 18 6-8 6-18 6-18-2.500-18-6z`} fill="var(--fill)" />)}</>,
    (tl, q, at) => void tl.from(q(".a"), { ...later, y: -26, opacity: 0, duration: 0.55, ease: "bounce.out", stagger: 0.13 }, at),
  ],
  [ // machine learning: a boundary learns to separate two groups
    <>
      <path className="b" pathLength="1" strokeDasharray="1" d="M12 46c12-2 14-26 40-30" />
      {[[16, 18], [25, 13], [18, 30], [30, 22]].map(([x, y]) => <circle key={x} className="a" cx={x} cy={y} r="3" fill="currentColor" />)}
      {[[34, 46], [46, 34], [49, 48], [38, 36]].map(([x, y]) => <circle key={x} className="a" cx={x} cy={y} r="3" />)}
    </>,
    (tl, q, at) => void tl.from(q(".a"), { ...later, scale: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(3)", stagger: 0.05 }, at).from(q(".b"), draw, "<0.35"),
  ],
  [ // backend: a server answers
    <>{[14, 34].map((y) => <g key={y}><rect x="12" y={y} width="40" height="16" rx="4" /><path d={`M34 ${y + 8}h11`} /><circle className="a" cx="21" cy={y + 8} r="2.6" fill="currentColor" /></g>)}</>,
    (tl, q, at) => void tl.fromTo(q(".a"), { opacity: 1 }, { ...later, opacity: 0.1, duration: 0.12, repeat: 5, yoyo: true, stagger: 0.08 }, at),
  ],
  [ // interface: a page builds itself and gets clicked
    <>
      <rect x="10" y="13" width="44" height="38" rx="5" /><path d="M10 23h44" />
      <path className="a" d="M17 31h14M17 38h9" /><rect className="a" x="37" y="30" width="10" height="13" rx="2" />
      <path className="b" d="m30 36 4 15 3.500-5.500L44 45z" fill="currentColor" />
    </>,
    (tl, q, at) => void tl.from(q(".a"), { ...later, opacity: 0, y: 6, duration: 0.35, stagger: 0.12 }, at).from(q(".b"), { ...later, x: 14, y: 12, duration: 0.5, ease: "power3.out" }, "<0.1").to(q(".b"), { scale: 0.8, duration: 0.1, repeat: 1, yoyo: true }),
  ],
  [ // desktop and testing: checks pass on a screen
    <>
      <rect x="10" y="12" width="44" height="31" rx="5" /><path d="M25 52h14M32 43v9" />
      <path className="a" pathLength="1" strokeDasharray="1" strokeWidth="3.6" d="m22 28 7 7 13-14" />
    </>,
    (tl, q, at) => void tl.from(q(".a"), draw, at),
  ],
];

export default function Skills() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ wide: "(min-width: 64rem)", motion: "(prefers-reduced-motion: no-preference)" }, ({ conditions }) => {
        if (!conditions?.motion) return;
        const axis = conditions.wide ? "left" : "top";
        const stations = gsap.utils.toArray<HTMLElement>(".station", root.current);
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2, scrollTrigger: { trigger: ".stations", start: "top 80%", end: "bottom 10%", toggleActions: "play pause resume pause" } });
        // the other skills pass a wave along, now and then
        gsap.timeline({ repeat: -1, repeatDelay: 2.5, scrollTrigger: { trigger: ".others", start: "top 85%", end: "bottom 10%", toggleActions: "play pause resume pause" } })
          .to(".others .tech-tile", { keyframes: { y: [0, -9, 0], rotation: [0, 5, 0] }, duration: 0.55, ease: "power1.inOut", stagger: 0.09 });
        stations.forEach((s, i) => {
          const q = gsap.utils.selector(s);
          const at = `s${i}`;
          tl.addLabel(at)
            .to(q(".medal"), { backgroundColor: "#8a2d22", color: "#f9e8e0", "--fill": "#8a2d22", scale: 1.1, duration: 0.3, ease: "back.out(2)" }, at)
            .to(q(".tech-tile"), { keyframes: { y: [0, -9, 0], rotation: [0, 5, 0] }, duration: 0.55, ease: "power1.inOut", stagger: 0.09 }, `${at}+=0.15`);
          arts[i]?.[1](tl, q, at);
          tl.to(q(".medal"), { backgroundColor: "#dde4e8", color: "#8a2d22", "--fill": "#dde4e8", scale: 1, duration: 0.45 }, `${at}+=1.25`);
          const dot = q(".track i");
          if (dot.length) tl.set(dot, { opacity: 1 }, `${at}+=1.2`).fromTo(dot, { [axis]: "0%" }, { [axis]: "100%", duration: 0.75, ease: "power2.inOut" }, `${at}+=1.2`).set(dot, { opacity: 0 });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
    <dl className="stations grid gap-x-8 lg:grid-cols-5">
      {me.skills.map(([area, list], i) => (
        <div key={area} className="station">
          {i < me.skills.length - 1 && <span className="track" aria-hidden="true"><i /></span>}
          <span className="medal" style={{ "--fill": "#dde4e8" } as React.CSSProperties} aria-hidden="true">
            <svg viewBox="0 0 64 64" className="w-[62%] overflow-visible" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{arts[i]?.[0]}</svg>
          </span>
          <dt className="flex min-h-(--size) items-center text-[1.6rem] leading-tight tracking-[-0.02em] lg:min-h-0">{area}</dt>
          <dd><ul className="mt-4 grid gap-3 sm:max-lg:grid-cols-2">{list.split(", ").map((t) => <Tech key={t} name={t} />)}</ul></dd>
        </div>
      ))}
    </dl>
    <h3 className="mt-16 mb-6 text-[1.6rem] leading-tight tracking-[-0.02em] lg:mt-20">Other skills</h3>
    <ul className="others flex flex-wrap gap-x-9 gap-y-4">{me.otherSkills.split(", ").map((t) => <Tech key={t} name={t} />)}</ul>
    </div>
  );
}
