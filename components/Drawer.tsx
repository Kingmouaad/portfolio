"use client";

import Image from "next/image";
import { Fragment, useRef, useState, type FocusEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Logo from "@/components/Logo";
import OpenLink from "@/components/OpenLink";
import Words from "@/components/Words";
import { projects } from "@/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Every project as a folder in one drawer. Folders are sticky, so the ".mark" before each one keeps its
// real place on the page: tabs link to it, and scroll animations measure from it.
export default function Drawer() {
  const root = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0);

  useGSAP(
    () => {
      const marks = gsap.utils.toArray<HTMLElement>(".mark");
      marks.forEach((trigger, i) => {
        if (i) ScrollTrigger.create({ trigger, start: "top 45%", onEnter: () => setFront(i), onLeaveBack: () => setFront(i - 1) });
      });

      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("li", { yPercent: 110, duration: 0.7, ease: "back.out(1.4)", stagger: 0.05, delay: 0.2 });
      });
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference) and (min-height: 40rem)", () => {
        const folders = gsap.utils.toArray<HTMLElement>(".folder");
        folders.slice(1).forEach((folder, i) => {
          gsap
            .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: marks[i + 1], start: () => `top ${64 + folder.offsetHeight}px`, end: "top 64px", scrub: true } })
            .to(folders[i].firstElementChild, { scale: 0.9, opacity: 0.35 }, 0)
            .from(folder.querySelector(".sheet"), { yPercent: 35, rotation: 5 }, 0)
            .from(folder.querySelector(".logo"), { scale: 0.4, rotation: -35 }, 0);
        });
      });
    },
    { scope: root },
  );

  // A folder that others already cover still counts as visible to the browser, so bring it back when tabbed to.
  function uncover(e: FocusEvent<HTMLElement>) {
    if (e.target.matches(".folder:focus-visible")) e.target.previousElementSibling!.scrollIntoView();
  }

  return (
    <div ref={root} className="drawer" onFocus={uncover}>
      <nav aria-label="All projects" className="sticky top-0 z-10 overflow-clip bg-paper">
        <ul className="mx-auto flex max-w-[100rem] gap-0.5 px-1.5 md:gap-1.5 md:px-gutter">
          {projects.map((p, i) => (
            <li key={p.slug} className="flex-1">
              <a href={`#${p.slug}`} aria-label={p.title} title={p.title} aria-current={i === front ? "true" : undefined} className="tab" style={{ "--c": p.color, "--i": p.ink } as React.CSSProperties}>
                <Logo slug={p.slug} className="size-8 md:size-10" />
                <span className="truncate font-sans text-base font-medium">{p.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {projects.map((p, i) => (
        <Fragment key={p.slug}>
          <div id={p.slug} className="mark" />
          <OpenLink href={`/work/${p.slug}`} color={p.color} ink={p.ink} className="folder group">
            <div className={`wrap grid h-full items-center gap-x-[clamp(2rem,5vw,6rem)] gap-y-8 py-8 md:grid-cols-[4fr_7fr] md:content-center ${p.cover ? "content-start" : "content-center"}`}>
              <div>
                <Logo slug={p.slug} className={`size-20 md:size-[clamp(6rem,9vw,8rem)] ${p.cover ? "" : "md:hidden"}`} />
                <h2 className="mt-5 text-display md:mt-8"><Words text={p.title} /></h2>
                <p className="mt-3 max-w-[26rem] text-pretty md:mt-5">{p.line}</p>
                <p className="mt-3 font-sans text-base max-md:hidden">{p.stack}</p>
                <span className="pill mt-5 bg-(--i) text-(--c) group-hover:scale-105 md:mt-8">See how it works</span>
              </div>
              {p.cover ? (
                <Image className="sheet h-auto w-full rounded-xl shadow-2xl" src={p.cover} alt="" width={1400} height={875} loading={i ? "lazy" : "eager"} />
              ) : (
                <Logo slug={p.slug} className="sheet mx-auto w-[min(60%,24rem)] max-md:hidden" />
              )}
            </div>
          </OpenLink>
        </Fragment>
      ))}
    </div>
  );
}
