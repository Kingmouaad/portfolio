"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Motion() {
  useGSAP(() => {
    // Land the cover flight started by <CoverLink>.
    const layer = document.querySelector(".flight");
    if (layer) {
      window.scrollTo({ top: 0, behavior: "instant" });
      const img = document.querySelector<HTMLImageElement>("main .case-cover img");
      const ready = img?.decode().catch(() => {});
      Promise.race([ready, new Promise((r) => setTimeout(r, 1500))]).then(() => layer.remove());
    }

    // Screenshots settle into their frames while you scroll.
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".project [data-shot]").forEach((shot) => {
        gsap.from(shot, {
          yPercent: 9,
          ease: "none",
          scrollTrigger: { trigger: shot.closest("[data-cover]"), start: "clamp(top bottom)", end: "clamp(center center)", scrub: true },
        });
      });
    });
  });
  return null;
}
