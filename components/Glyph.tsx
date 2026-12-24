const paths: Record<string, React.ReactNode> = {
  "cafeteria-ai": <><path d="M8 11h32v21H21l-8 7v-7H8z" /><path d="M17 21.5h.01M24 21.5h.01M31 21.5h.01" strokeWidth="4" /></>,
  "pdf-vocabulary-reader": <><path d="M12 6h18l7 7v29H12z" /><path d="M18 18h8M18 34h13" /><path d="M18 26h13" strokeWidth="5" /></>,
  marfa3: <path d="M8 40h32M12 40V14h6v26M18 40V9h7v31M29 14.5l6-1.6L41 38l-5.5 1.6z" />,
  lumina: <><path d="M10 38c2-14 10-25 28-28-1 16-10 23-22 23" /><path d="M10 38c4-8 9-13 16-17" /></>,
  luxe: <><path d="M10 16h28l3 25H7z" /><path d="M17 21v-7a7 7 0 0 1 14 0v7" /></>,
};

export default function Glyph({ slug }: { slug: string }) {
  return (
    <span className="glyph grid size-14 shrink-0 place-items-center rounded-2xl md:size-[4.6rem]">
      <svg viewBox="0 0 48 48" className="size-8 md:size-11" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[slug]}</svg>
    </span>
  );
}
