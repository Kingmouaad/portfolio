import Logo from "@/components/Logo";
import OpenLink from "@/components/OpenLink";
import Words from "@/components/Words";
import type { Project } from "@/content";

export default function Row({ project: p, note, go = "See how it works", className = "" }: { project: Project; note?: string; go?: string; className?: string }) {
  return (
    <OpenLink href={`/work/${p.slug}`} color={p.color} ink={p.ink} className={`row project block ${className}`}>
      <span className="fill" />
      <div className="wrap grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-[clamp(1.4rem,2.4vw,2.2rem)] md:grid-cols-[7fr_4fr_auto] md:gap-x-10">
        <div className="slide">
          {note && <span className="mb-2 block">{note}</span>}
          <h2 className="text-display"><Words text={p.title} /></h2>
        </div>
        <span className="slide order-last col-span-2 md:order-none md:col-span-1">
          {p.line}
          <span className="go hidden font-sans text-base font-medium md:block">{go}</span>
        </span>
        <Logo slug={p.slug} className="size-16 md:size-[5.5rem]" />
      </div>
    </OpenLink>
  );
}
