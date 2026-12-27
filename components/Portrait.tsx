"use client";

import { useEffect, useRef } from "react";
import { me } from "@/content";

const COLS = 80;
const ROWS = 100;

// A portrait made of data points: every dot is one sample of the picture. The dots draw it, then the photo takes over; hover to get the dots back. With no photo yet, a figure is drawn instead.
export default function Portrait({ french = false }: { french?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const heat = new Float32Array(COLS * ROWS);
    const mouse = { x: -99, y: -99 };
    let tone = new Float32Array(COLS * ROWS);
    let start = 0;
    let frame = 0;

    function sample(source: CanvasImageSource, sw: number, sh: number) {
      const c = document.createElement("canvas");
      c.width = COLS;
      c.height = ROWS;
      const g = c.getContext("2d")!;
      const k = Math.max(COLS / sw, ROWS / sh);
      g.imageSmoothingQuality = "high";
      g.drawImage(source, (COLS - sw * k) / 2, (ROWS - sh * k) / 2, sw * k, sh * k);
      const px = g.getImageData(0, 0, COLS, ROWS).data;
      tone = tone.map((_, i) => (px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11) / 255);
      start = performance.now();
      wake();
    }

    function draw(now: number) {
      frame = 0;
      const w = canvas.width;
      const h = canvas.height;
      const cell = w / COLS;
      const t = still ? 9 : (now - start) / 1000;
      let moving = t < 2.4;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#f9e8e0";
      ctx.beginPath();
      for (let i = 0; i < tone.length; i++) {
        const x = i % COLS;
        const y = (i / COLS) | 0;
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const goal = Math.exp(-(dx * dx + dy * dy) / 80);
        const step = (goal - heat[i]) * 0.14;
        heat[i] += step;
        if (Math.abs(step) > 0.002) moving = true;
        // the picture resolves from an even grid, sweeping down from the top
        const p = Math.min(1, Math.max(0, t * 1.1 - (y / ROWS) * 1.2));
        const e = 1 - (1 - p) ** 3;
        const r = cell * 0.56 * ((1 - e) * 0.22 + e * (0.1 + tone[i] * 0.9)) * (1 + heat[i] * 0.35);
        const cx = (x + 0.5 + dx * heat[i] * 0.22) * cell;
        const cy = (y + 0.5 + dy * heat[i] * 0.22) * cell;
        ctx.moveTo(cx + r, cy);
        ctx.arc(cx, cy, r, 0, 7);
      }
      ctx.fill();
      if (moving) wake();
    }
    function wake() {
      frame ||= requestAnimationFrame(draw);
    }

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(2, devicePixelRatio);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      wake();
    });
    resize.observe(canvas);

    const move = (e: PointerEvent) => {
      if (still) return;
      const r = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * COLS;
      mouse.y = ((e.clientY - r.top) / r.height) * ROWS;
      wake();
    };
    const leave = () => {
      mouse.x = mouse.y = -99;
      wake();
    };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);

    if (me.photo) {
      const img = new Image();
      img.onload = () => sample(img, img.naturalWidth, img.naturalHeight);
      img.src = "/me-dots.jpg";
    } else {
      sample(figure(), 480, 600);
    }
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <figure className="group relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-red text-blush">
      <canvas ref={ref} className="absolute inset-0 size-full" role="img" aria-hidden={!!me.photo} aria-label={me.photo ? undefined : "Placeholder portrait"} />
      {me.photo && (
        <div className="pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover:opacity-0">
          <img className="size-full object-cover grayscale motion-safe:animate-[reveal_0.8s_2.4s_both]" src={me.photo} alt={`Portrait of ${me.fullName}`} />
        </div>
      )}
      {!me.photo && <figcaption className="absolute bottom-4 left-4 rounded-full bg-red px-3 py-1 font-sans text-sm">{french ? "Ma photo arrive bientôt" : "My photo goes here soon"}</figcaption>}
    </figure>
  );
}

function figure() {
  const c = document.createElement("canvas");
  c.width = 480;
  c.height = 600;
  const g = c.getContext("2d")!;
  const shade = (x: number, y: number, r: number, light: string, dark: string) => {
    const s = g.createRadialGradient(x, y, 0, x, y, r);
    s.addColorStop(0, light);
    s.addColorStop(1, dark);
    return s;
  };
  g.fillStyle = "#1c1c1c";
  g.fillRect(0, 0, 480, 600);
  g.fillStyle = shade(150, 470, 330, "#b5b5b5", "#3a3a3a"); // shoulders
  g.beginPath();
  g.moveTo(20, 600);
  g.bezierCurveTo(30, 470, 110, 440, 190, 415);
  g.lineTo(290, 415);
  g.bezierCurveTo(370, 440, 450, 470, 460, 600);
  g.fill();
  g.fillStyle = shade(205, 380, 110, "#a8a8a8", "#4a4a4a"); // neck
  g.fillRect(192, 330, 96, 100);
  g.beginPath();
  g.ellipse(240, 425, 50, 26, 0, 0, 7);
  g.fill();
  g.fillStyle = shade(195, 230, 190, "#ffffff", "#5c5c5c"); // face
  g.beginPath();
  g.ellipse(240, 250, 92, 122, 0, 0, 7);
  g.fill();
  g.fillStyle = "#333"; // hair
  g.beginPath();
  g.moveTo(140, 262);
  g.bezierCurveTo(118, 120, 190, 88, 250, 92);
  g.bezierCurveTo(330, 92, 362, 150, 340, 262);
  g.bezierCurveTo(330, 200, 300, 182, 262, 180);
  g.bezierCurveTo(215, 182, 160, 186, 140, 262);
  g.fill();
  return c;
}
