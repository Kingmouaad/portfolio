"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);
gsap.config({ nullTargetWarn: false }); // not every page has a big name

// Page-level motion: lands the opening animation, brings in the name, and inks sentences as you read down.
export default function Reveal() {
  useGSAP(() => {
    const layer = document.querySelector(".flight");
    if (layer) {
      window.scrollTo({ top: 0, behavior: "instant" });
      requestAnimationFrame(() => requestAnimationFrame(() => layer.remove()));
    }
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-letter]", { yPercent: 115, duration: 1.1, ease: "expo.out", stagger: 0.035 });
      gsap.from("[data-late]", { opacity: 0, y: 18, duration: 0.8, ease: "power3.out", stagger: 0.08, delay: 0.45 });
      gsap.utils.toArray<HTMLElement>("[data-read]").forEach((p) => {
        gsap.from(p.querySelectorAll("[data-word]"), { opacity: 0.15, stagger: 0.1, ease: "none", scrollTrigger: { trigger: p, start: "top 85%", end: "clamp(bottom 55%)", scrub: true } });
      });
    });
  });
  return null;
}
