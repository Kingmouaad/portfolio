"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent, PointerEvent, ReactNode } from "react";
import gsap from "gsap";

// Opening a project: its colour grows from the row to the whole screen while the title's words fly to
// where the case page shows them. <Reveal> removes the ".flight" layer once that page is ready.
export default function OpenLink({ href, className, color, ink, children }: { href: string; className: string; color: string; ink: string; children: ReactNode }) {
  const router = useRouter();

  function side(e: PointerEvent<HTMLAnchorElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--from", e.clientY < r.top + r.height / 2 ? "0%" : "100%");
  }

  function open(e: MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    if (document.querySelector(".flight")) return;

    const row = e.currentTarget;
    const title = row.querySelector("h2")!;
    const layer = document.createElement("div");
    layer.className = "flight fixed inset-0 z-50 overflow-hidden";
    layer.setAttribute("aria-hidden", "true");
    layer.style.color = ink;
    layer.innerHTML = '<div class="absolute" data-bg></div><div class="wrap relative pt-[5.5rem]"><div class="case-hero"><p></p></div></div>';
    const bg = layer.querySelector<HTMLElement>("[data-bg]")!;
    const target = layer.querySelector("p")!;
    target.className = "text-display tracking-[-0.03em] text-balance";
    target.innerHTML = title.innerHTML;
    bg.style.background = color;
    document.body.append(layer);

    const box = row.getBoundingClientRect();
    const from = [...title.querySelectorAll("[data-word]")].map((w) => w.getBoundingClientRect());
    const words = [...target.querySelectorAll<HTMLElement>("[data-word]")];
    const to = words.map((w) => w.getBoundingClientRect());

    gsap
      .timeline({ defaults: { duration: 0.8, ease: "expo.inOut" }, onComplete: () => router.push(href) })
      .fromTo(bg, { top: box.top, left: box.left, width: box.width, height: box.height }, { top: 0, left: 0, width: innerWidth, height: innerHeight }, 0)
      .from(words, { x: (i) => from[i].left - to[i].left, y: (i) => from[i].top - to[i].top, scale: (i) => from[i].height / to[i].height, transformOrigin: "0 0", stagger: 0.04 }, 0);
    // Never leave the visitor behind a frozen layer if navigation fails.
    setTimeout(() => layer.remove(), 6000);
  }

  return (
    <Link href={href} className={className} style={{ "--c": color, "--i": ink } as React.CSSProperties} onPointerEnter={side} onPointerLeave={side} onClick={open}>
      {children}
    </Link>
  );
}
