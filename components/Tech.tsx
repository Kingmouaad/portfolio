import { logos } from "@/components/logos";

// Ideas and tools without a logo of their own get a drawn one.
const drawn: Record<string, string> = {
  pgvector: "M4 20 19 5M12 5h7v7M4 20h.01M8 7h.01M16 17h.01M5 12h.01",
  "Text classification": "M3 6h8M3 12h8M3 18h8M14 6h2M14 12h2M14 18h2M20 6h.01M20 12h.01M20 18h.01",
  "Vector search": "M15.5 15.5 21 21M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM8 9h.01M12 8h.01M10 12h.01",
  Zustand: "M5.3 9.6A3 3 0 1 1 9 5.6M18.7 9.6A3 3 0 1 0 15 5.6M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM9 11.5h.01M15 11.5h.01M10.5 15.5h3",
  "pdf.js": "M6 2.5h8l5 5v14H6zM14 2.5v5h5M9.5 12.5h6M9.5 16.5h4",
};
const onDark = ["GSAP", "Vitest", "JavaScript"]; // bright logos need a dark tile
const wordmarks = ["GSAP", "SQLAlchemy", "scikit-learn"]; // logos with letters in them need more room

// iconOnly: the name shows on hover, on focus and on tap, and is always read out by screen readers.
export default function Tech({ name, iconOnly }: { name: string; iconOnly?: boolean }) {
  const logo = logos[name];
  return (
    <li className="tech relative flex items-center gap-3.5" tabIndex={iconOnly ? 0 : undefined}>
      <span className={`tech-tile grid size-12 shrink-0 place-items-center rounded-xl ${onDark.includes(name) ? "bg-ink" : "bg-white"}`}>
        {name === "Matplotlib" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/tech/matplotlib.svg" alt="" width={32} height={32} />
        ) : logo ? (
          <svg viewBox="0 0 24 24" className={wordmarks.includes(name) ? "size-9.5" : "size-6.5"} fill={logo[0]} aria-hidden="true"><path d={logo[1]} /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-6.5 text-red" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={drawn[name] ?? "M12 12h.01"} /></svg>
        )}
      </span>
      <span className={iconOnly ? "tech-tip" : "font-sans text-base"}>{name}</span>
    </li>
  );
}
