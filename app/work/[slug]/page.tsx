import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import Cover from "@/components/Cover";
import CoverLink from "@/components/CoverLink";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import Table from "@/components/Table";
import { projects } from "@/content";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.line, openGraph: p.cover ? { images: [p.cover] } : undefined };
}

export default async function Case({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  const row = "mt-[clamp(3.5rem,6vw,5.5rem)] grid gap-x-16 gap-y-4 md:grid-cols-[4fr_8fr]";

  return (
    <>
      <Nav />
      <main id="main" className="wrap pb-section">
        <div className="case-cover">
          <Cover project={p} alt={p.alt} preload sizes="(max-width: 1344px) 84vw, 1100px" />
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid gap-x-16 gap-y-8 md:grid-cols-[7fr_5fr]">
          <div>
            <h1 className="text-display">{p.title}</h1>
            <p className="mt-4 max-w-[34rem] text-[1.2rem]/[1.6] text-soft text-pretty">{p.line}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {p.live && <a className="button button-dark" href={p.live}>{p.liveLabel ?? "Open live site"}</a>}
              <a className="button" href={p.code}>Read the code</a>
            </div>
          </div>
          <Table className="self-start" rows={[["Built with", p.stack], ["Year", p.year]]} />
        </div>

        {p.results && (
          <section className={row}>
            <h2 className="text-title">Measured results</h2>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-9">
              {p.results.map((r) => (
                <div key={r.what} className="flex flex-col-reverse justify-end gap-1.5">
                  <dt className="text-soft">{r.what}, down from {r.before}</dt>
                  <dd className="text-display font-medium tracking-[-0.03em] whitespace-nowrap">{r.after}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {p.sections.map((s) => (
          <section key={s.title} className={row}>
            <h2 className="text-title">{s.title}</h2>
            <div className="grid max-w-[40rem] gap-4 text-[1.125rem] text-soft">{s.text.map((t) => <p key={t}>{t}</p>)}</div>
          </section>
        ))}

        {p.extra && (
          <Image className="mt-[clamp(3.5rem,6vw,5.5rem)] h-auto w-full rounded-2xl" src={p.extra.src} alt={p.extra.alt} width={1400} height={900} sizes="(max-width: 1344px) 92vw, 1230px" />
        )}

        <CoverLink href={`/work/${next.slug}`} className="next group mt-section grid items-center gap-x-16 gap-y-6 border-t border-line pt-12 md:grid-cols-[7fr_5fr]">
          <div>
            <p className="text-soft">Next project</p>
            <h2 className="mt-1 text-display decoration-2 underline-offset-8 group-hover:underline">{next.title}</h2>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl" data-cover>
            <Cover project={next} sizes="(max-width: 767px) 84vw, 35vw" />
          </div>
        </CoverLink>
      </main>
      <Contact />
      <Motion />
    </>
  );
}
