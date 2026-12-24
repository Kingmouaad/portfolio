"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

let drawn = false; // it draws itself once per visit, not on every page

// The logo: an M that is an owl's ears, brow and beak, with donut charts for eyes. Still versions are in /brand.
export default function Owl() {
  const root = useRef<SVGSVGElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const middle = { transformOrigin: "50% 50%" };
        if (!drawn) {
          drawn = true;
          gsap.timeline()
            .fromTo(".owl-m", { strokeDasharray: "0 1" }, { strokeDasharray: "1 0", duration: 0.9, ease: "power2.inOut" })
            .from(".owl-arc", { strokeDasharray: "0 1", duration: 0.7, ease: "power2.out", stagger: 0.1 }, "-=0.25")
            .from(".owl-beak", { ...middle, scale: 0, duration: 0.4, ease: "back.out(3)" }, "<0.2");
        }
        gsap.timeline({ repeat: -1, repeatDelay: 4.2, delay: 2.5 }).to(".owl-eye", { ...middle, scaleY: 0.08, duration: 0.09, repeat: 3, yoyo: true });

        const x = gsap.quickTo(".owl-pupil", "x", { duration: 0.35, ease: "power2.out" });
        const y = gsap.quickTo(".owl-pupil", "y", { duration: 0.35, ease: "power2.out" });
        const look = contextSafe!((e: PointerEvent) => {
          const box = root.current!.getBoundingClientRect();
          const dx = e.clientX - box.x - box.width / 2;
          const dy = e.clientY - box.y - box.height / 2;
          const far = Math.hypot(dx, dy) || 1;
          const reach = Math.min(far / 12, 8);
          x((dx / far) * reach);
          y((dy / far) * reach);
        });
        addEventListener("pointermove", look, { passive: true });
        return () => removeEventListener("pointermove", look);
      });
    },
    { scope: root },
  );

  return (
    <svg ref={root} viewBox="0 0 200 200" className="size-11 shrink-0 rounded-xl bg-[#1d4a45] p-1" fill="none" aria-hidden="true">
      <path className="owl-m" pathLength="1" d="M26 172V34L100 96L174 34V172" stroke="#f9e8e0" strokeWidth="20" strokeMiterlimit="8" />
      {[[66, 0.72], [134, 0.46]].map(([cx, part]) => (
        <g key={cx} className="owl-eye">
          <circle cx={cx} cy="126" r="22" stroke="#f9e8e0" strokeOpacity="0.25" strokeWidth="11" />
          <circle className="owl-arc" cx={cx} cy="126" r="22" stroke="#f0b431" strokeWidth="11" pathLength="1" strokeDasharray={`${part} 1`} transform={`rotate(-90 ${cx} 126)`} />
          <circle className="owl-pupil" cx={cx} cy="126" r="9" fill="#f9e8e0" />
        </g>
      ))}
      <path className="owl-beak" d="M100 136l10 13-10 18-10-18z" fill="#f0b431" />
    </svg>
  );
}
