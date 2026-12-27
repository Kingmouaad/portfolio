"use client";

import { useEffect, useRef, useState } from "react";

// When each step of the film starts, in seconds, and then when the film ends.
const films: Record<string, number[]> = {
  "cafeteria-ai": [0, 3, 6.4, 10, 13.6, 18],
  "pdf-vocabulary-reader": [0, 3.6, 7.9, 11.2, 17],
  marfa3: [0, 4.6, 9, 18.2],
  majlis: [0, 4.2, 7.7, 11.4, 17],
  fatoora: [0, 4.6, 8.5, 12.2, 17.6],
  cadence: [0, 4.5, 9, 13, 19],
  lumina: [0, 5, 9, 13, 19],
  plate: [0, 4.7, 9, 13.6, 17.4],
  prism: [0, 4.4, 8.6, 13, 19.6],
};
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The film of a project, with its steps written beside it. */
export default function Scene({ slug, steps, children }: { slug: string; steps: string[]; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const at = films[slug];
  const last = steps.length - 1;

  // The browser may refuse to play, for example to save power.
  const play = () => video.current!.play().then(() => setPlaying(true), () => setPlaying(false));
  // For people who asked for less motion: one still picture, near the end of the step.
  const still = (i: number) => { video.current!.currentTime = at[i + 1] - (i < last ? 0.55 : 0.05); };

  useEffect(() => {
    let frame = 0;
    let gone = false;
    const el = video.current!;
    const file = `/film/${slug}.mp4`;
    const follow = () => {
      const t = video.current!.currentTime + 0.02; // a jump can land just before the step
      const i = Math.max(0, at.findLastIndex((from, n) => n <= last && t >= from));
      setStep(i);
      root.current!.style.setProperty("--p", String(Math.min(1, (t - at[i]) / (at[i + 1] - at[i]))));
      frame = requestAnimationFrame(follow);
    };
    // Start when the opening animation has uncovered the page.
    const wait = () => {
      if (document.querySelector(".flight")) frame = requestAnimationFrame(wait);
      else { play(); follow(); }
    };
    // Cloudflare's static files cannot send a part of a file, and Safari and jumping to a step need that.
    // So take the whole film (2 MB) first and play it from memory.
    fetch(file).then((r) => (r.ok ? r.blob() : Promise.reject())).then(URL.createObjectURL).catch(() => file).then((src) => {
      if (gone) return URL.revokeObjectURL(src);
      el.src = src;
      if (!calm()) return wait();
      el.addEventListener("loadedmetadata", () => { still(0); setPlaying(false); follow(); }, { once: true });
    });
    return () => { gone = true; cancelAnimationFrame(frame); URL.revokeObjectURL(el.src); };
  }, []);

  function go(i: number) {
    if (calm()) return still(i);
    video.current!.currentTime = at[i];
    play();
  }
  function toggle() {
    if (!playing) return void play(); // after the end, the browser starts again from the beginning
    video.current!.pause();
    setPlaying(false);
  }

  return (
    <div ref={root} className="case-hero">
      <div>{children}</div>
      <video ref={video} poster={`/film/${slug}.webp`} aria-label={steps.join(". ")} width={1152} height={864} onEnded={() => setPlaying(false)} muted playsInline preload="auto" className="mx-auto h-auto w-full max-w-[min(46rem,88svh)] self-center rounded-2xl lg:col-start-2 lg:row-span-2 lg:row-start-1" />
      <div>
        <ol className="max-w-[30rem]">
          {steps.map((s, i) => (
            <li key={s}>
              <button type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined} className={`relative block w-full cursor-pointer py-2.5 text-left transition-opacity duration-300 hover:opacity-100 ${i === step ? "" : "opacity-65"}`}>
                {s}
                <span className="absolute inset-x-0 bottom-0 h-px bg-current opacity-30" />
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-current" style={{ transform: i === step ? "scaleX(var(--p, 0))" : "scaleX(0)" }} />
              </button>
            </li>
          ))}
        </ol>
        <button type="button" onClick={toggle} className="mt-4 min-h-11 cursor-pointer font-sans text-base font-medium underline underline-offset-4">{playing ? "Pause" : step === last ? "Watch again" : "Play"}</button>
      </div>
    </div>
  );
}
