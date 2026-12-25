import Image from "next/image";
import type { Shot } from "@/content";

/** More screens of a project. With a phone screen: it stands in a column of the project's colour, next to the wide ones.
    Without: the wide ones step from side to side, each with its caption in the free space. */
export default function Shots({ shots, flip }: { shots: Shot[]; flip: boolean }) {
  const phone = shots.find((s) => s.phone);
  const wide = shots.filter((s) => !s.phone);

  if (!phone) return (
    <div className="grid gap-[clamp(2.5rem,5vw,5rem)]">
      {wide.map((s, i) => (
        <figure key={s.src} className={`grid items-end gap-x-10 gap-y-3 ${i % 2 ? "md:grid-cols-[3fr_9fr]" : "md:grid-cols-[9fr_3fr]"}`}>
          <Wide shot={s} />
          {s.caption && <figcaption className={`text-soft text-pretty ${i % 2 ? "md:order-first" : ""}`}>{s.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );

  return (
    <div className={`grid gap-x-[clamp(1.25rem,3vw,3rem)] gap-y-10 ${flip ? "md:grid-cols-[4fr_8fr]" : "md:grid-cols-[8fr_4fr]"}`}>
      <div className="grid content-start gap-10">
        {wide.map((s) => (
          <figure key={s.src}>
            <Wide shot={s} />
            {s.caption && <figcaption className="mt-3 max-w-[36rem] text-soft text-pretty">{s.caption}</figcaption>}
          </figure>
        ))}
      </div>
      <div className={`grid items-start justify-items-center rounded-[2rem] bg-(--c) p-[clamp(1.75rem,3vw,3rem)] ${flip ? "md:order-first" : ""}`}>
        <Image className="h-auto w-full max-w-[20rem] rounded-xl md:sticky md:top-8" src={phone.src} alt={phone.alt} width={780} height={1688} />
      </div>
    </div>
  );
}

function Wide({ shot }: { shot: Shot }) {
  return <Image className="h-auto w-full rounded-xl outline outline-ink/15" src={shot.src} alt={shot.alt} width={1600} height={1000} />;
}
