import Link from "next/link";
import { servicePath, services, type Service } from "@/services";

/** The services as pictures, each one the first frame of its film. */
export default function ServiceTiles({ french = false, except }: { french?: boolean; except?: Service }) {
  const shown = services.filter((s) => s !== except);
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 md:gap-6 ${except ? "lg:grid-cols-3 sm:max-lg:[&>:last-child]:col-span-2" : ""}`}>
      {shown.map((s) => {
        const t = french ? s.fr : s.en;
        return (
          <li key={s.film}>
            <Link href={servicePath(s, french)} style={{ "--c": s.color, "--i": s.ink } as React.CSSProperties} className="tile flex h-full flex-col overflow-hidden rounded-[2rem] bg-(--c) text-(--i)">
              <span className="block overflow-hidden"><img src={`/film/service-${s.film}.webp`} alt="" width={1152} height={864} loading="lazy" className="aspect-[16/10] w-full object-cover" /></span>
              <span className="flex grow items-end justify-between gap-6 p-6 md:p-8">
                <span>
                  <span className="block text-title">{t.name}</span>
                  <span className="mt-2 block max-w-[24rem] text-pretty">{t.short}</span>
                </span>
                <span className="icon-btn arrow shrink-0" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
