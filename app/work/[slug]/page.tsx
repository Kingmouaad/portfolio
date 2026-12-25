import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import { GitHub } from "@/components/Icons";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Row from "@/components/Row";
import Scene from "@/components/Scene";
import Shots from "@/components/Shots";
import Table from "@/components/Table";
import Tech from "@/components/Tech";
import Words from "@/components/Words";
import { me, projects } from "@/content";
import { JsonLd, meta, projectData } from "@/seo";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return meta({
    title: `${p.title}: ${p.line.split(/[,:.]/)[0]} | ${me.fullName}`,
    description: `${p.line} Built by ${me.fullName} with ${p.stack}.`,
    path: `/work/${p.slug}`,
    image: p.cover ? p.slug : "home",
  });
}

export default async function Case({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  const colors = { "--c": p.color, "--i": p.ink } as React.CSSProperties;
  const gap = "mt-[clamp(3.5rem,6vw,5.5rem)]";
  const row = `${gap} grid gap-x-16 gap-y-4 md:grid-cols-[4fr_8fr]`;
  const pill = "pill hover:bg-(--i) hover:text-(--c)";

  const section = (s: (typeof p.sections)[number]) => (
    <section key={s.title} className={row}>
      <h2 className="text-title">{s.title}</h2>
      <div className="grid max-w-[40rem] gap-4">{s.text.map((t) => <p key={t}>{t}</p>)}</div>
    </section>
  );

  return (
    <>
      <JsonLd data={projectData(p)} />
      <main>
      <div style={colors} className="bg-(--c) text-(--i)">
        <Nav />
        <div id="main" className="wrap">
          <Scene slug={p.slug} steps={p.steps}>
            <h1 className="text-display"><Words text={p.title} /></h1>
            <p className="mt-5 max-w-[30rem] text-pretty">{p.line}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {p.live && <a className={`${pill} bg-(--i) text-(--c)`} href={p.live}>{p.liveLabel ?? "Open live site"}</a>}
              <a className={`${pill} [&>svg]:size-5`} href={p.code}><GitHub />Read the code</a>
            </div>
          </Scene>
        </div>
      </div>

      <div className="wrap pt-section pb-section">
        <Table rows={[["Built with", <ul key="stack" className="flex flex-wrap gap-3">{p.stack.split(", ").map((t) => <Tech key={t} name={t} iconOnly />)}</ul>], ["Year", p.year]]} />

        {p.results && (
          <section className={row}>
            <h2 className="text-title">Measured results</h2>
            <dl className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
              {p.results.map((r) => (
                <div key={r.what} className="flex flex-col-reverse justify-end gap-1.5">
                  <dt className="text-soft">{r.what}, down from {r.before}</dt>
                  <dd className="text-display tracking-[-0.03em] whitespace-nowrap">{r.after}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {p.sections.slice(0, 1).map(section)}

        {p.cover && (
          <div style={colors} className={`${gap} rounded-[2rem] bg-(--c) p-[clamp(0.9rem,5vw,5rem)]`}>
            <Image className="h-auto w-full rounded-xl" src={p.cover} alt={p.alt} width={1600} height={1000} />
          </div>
        )}

        {p.sections.slice(1, 2).map(section)}
        {p.shots && <div style={colors} className={gap}><Shots shots={p.shots} flip={i % 2 === 1} /></div>}
        {p.sections.slice(2).map(section)}
      </div>
      </main>
      <Row project={next} note="Next project" className="next" />
      <Contact />
      <Reveal />
    </>
  );
}
