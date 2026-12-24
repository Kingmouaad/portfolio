import Link from "next/link";
import Contact from "@/components/Contact";
import Cover from "@/components/Cover";
import CoverLink from "@/components/CoverLink";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import Table from "@/components/Table";
import { me, projects } from "@/content";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="wrap pt-[clamp(2.5rem,6vw,5.5rem)] pb-[clamp(3.5rem,6vw,5.5rem)]">
          <h1 className="max-w-[17em] text-display">
            {me.fullName}. <span className="text-soft">{me.role}.</span>
          </h1>
          <p className="mt-7 max-w-[36rem] text-[1.2rem]/[1.6] text-soft text-pretty">{me.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#work" className="button button-dark">See my work</a>
            <a href={`mailto:${me.email}`} className="button">Email me</a>
          </div>
        </section>

        <section id="work" aria-label="Work" className="wrap grid scroll-mt-6 gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((p, i) => (
            <CoverLink key={p.slug} href={`/work/${p.slug}`} className={`project group min-w-0 ${i === 0 ? "md:col-span-2" : ""}`}>
              <div
                className={`relative overflow-hidden rounded-2xl ${i === 0 ? "aspect-[4/3] md:aspect-[2/1]" : "aspect-[4/3]"}`}
                data-cover
              >
                <Cover project={p} sizes={i === 0 ? "(max-width: 1344px) 84vw, 1100px" : "(max-width: 767px) 84vw, 42vw"} preload={i === 0} />
              </div>
              <h2 className="mt-5 text-[1.4rem]/[1.3] decoration-1 underline-offset-4 group-hover:underline">{p.title}</h2>
              <p className="mt-1 text-soft">{p.line}</p>
            </CoverLink>
          ))}
        </section>

        <section className="wrap grid gap-x-16 gap-y-10 py-section md:grid-cols-[5fr_7fr]">
          <div>
            <h2 className="text-title">About</h2>
            <p className="mt-5 max-w-md text-soft">{me.about[0]}</p>
            <Link className="link mt-3 font-medium" href="/about">More about me</Link>
          </div>
          <Table rows={me.skills} />
        </section>
      </main>
      <Contact />
      <Motion />
    </>
  );
}
