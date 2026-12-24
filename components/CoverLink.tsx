"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import gsap from "gsap";

// The signature move: the clicked cover grows into the cover of the case page.
// <Motion> removes the ".flight" layer once that page is ready.
export default function CoverLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const router = useRouter();

  function fly(e: MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = e.currentTarget.querySelector<HTMLElement>("[data-cover]");
    if (!from) return;
    e.preventDefault();
    if (document.querySelector(".flight")) return;

    const layer = document.createElement("div");
    layer.className = "flight fixed inset-0 z-50";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML = '<div class="flight-bg absolute inset-0 bg-paper"></div><div class="absolute inset-x-0 top-nav"><div class="wrap"><div class="case-cover"></div></div></div>';
    document.body.append(layer);
    const { top, left, width, height } = layer.querySelector(".case-cover")!.getBoundingClientRect();

    const box = from.getBoundingClientRect();
    const cover = from.cloneNode(true) as HTMLElement;
    cover.className = "absolute overflow-hidden rounded-2xl";
    layer.append(cover);

    gsap
      .timeline({ defaults: { duration: 0.75, ease: "expo.inOut" }, onComplete: () => router.push(href) })
      .fromTo(".flight-bg", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none" }, 0)
      .fromTo(
        cover,
        { top: box.top, left: box.left, width: box.width, height: box.height },
        { top, left, width, height },
        0,
      );
    // Never leave the visitor behind a frozen layer if navigation fails.
    setTimeout(() => layer.remove(), 6000);
  }

  return (
    <Link href={href} className={className} onClick={fly} prefetch>
      {children}
    </Link>
  );
}
