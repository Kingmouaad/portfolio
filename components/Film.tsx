"use client";

import { useEffect, useRef, useState } from "react";

/** A short silent film that repeats while it is on screen. A click stops it. */
export default function Film({ name, french = false, className = "" }: { name: string; french?: boolean; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false); // by the visitor, or because they asked for less motion
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current!;
    const file = `/film/service-${name}.mp4`;
    let gone = false;
    let visible = false;
    let asked = false;
    stopped.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const play = () => { if (visible && !stopped.current) el.play().catch(() => {}); };
    // Taken whole and played from memory, for the same reason as in Scene.tsx. Only once it is near the screen.
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || asked) return;
      asked = true;
      fetch(file).then((r) => (r.ok ? r.blob() : Promise.reject())).then(URL.createObjectURL).catch(() => file).then((src) => {
        if (gone) return URL.revokeObjectURL(src);
        el.src = src;
        play();
      });
    }, { rootMargin: "50%" });
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) play(); else el.pause(); }, { threshold: 0.25 });
    near.observe(el);
    seen.observe(el);
    return () => { gone = true; near.disconnect(); seen.disconnect(); URL.revokeObjectURL(el.src); };
  }, [name]);

  function toggle() {
    stopped.current = playing;
    if (playing) video.current!.pause();
    else video.current!.play().catch(() => {});
  }

  return (
    <div className={`relative ${className}`}>
      <video ref={video} poster={`/film/service-${name}.webp`} width={1152} height={864} muted loop playsInline preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-hidden="true" className="film h-auto w-full" />
      <button type="button" onClick={toggle} aria-label={french ? (playing ? "Arrêter le film" : "Lire le film") : playing ? "Pause the film" : "Play the film"} className="icon-btn absolute right-4 bottom-4 cursor-pointer opacity-70 hover:opacity-100">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={playing ? "M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" : "M8 5v14l11-7z"} /></svg>
      </button>
    </div>
  );
}
