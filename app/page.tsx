import Link from "next/link";
import Contact from "@/components/Contact";
import Socials from "@/components/Icons";
import Logo from "@/components/Logo";
import Nav from "@/components/Nav";
import Portrait from "@/components/Portrait";
import Reveal from "@/components/Reveal";
import Row from "@/components/Row";
import ServiceTiles from "@/components/ServiceTiles";
import Skills from "@/components/Skills";
import Words from "@/components/Words";
import { me, projects } from "@/content";
import { homes, JsonLd, meta, personData, projectListData, site, websiteData } from "@/seo";

export const metadata = meta({ title: `${me.fullName} | Freelance Web Developer & Software Engineer`, description: "Freelance web developer and software engineer in Algeria, working remotely worldwide. Websites, online shops, web apps, dashboards and AI chatbots.", path: "/", languages: homes });

export default function Home() {
  return (
    <>
      <JsonLd data={[personData, websiteData, projectListData, { "@type": "ProfilePage", url: site, name: me.fullName, inLanguage: "en", mainEntity: { "@id": `${site}/#person` } }]} />
      <Nav />
      <main id="main">
        <section className="wrap grid items-start gap-x-[clamp(2rem,5vw,5rem)] gap-y-10 pt-4 pb-section md:min-h-[calc(100svh-5.5rem)] md:grid-cols-[1fr_minmax(17rem,29vw)] md:pb-16">
          <div>
            <h1 className="text-name tracking-[-0.045em]">
              <span className="sr-only">{me.fullName}</span>
              {me.fullName.split(" ").map((w) => (
                <span key={w} aria-hidden="true" className="-mt-[0.14em] -mb-[0.18em] block overflow-hidden pt-[0.14em] pb-[0.18em]">
                  {[...w].map((l, i) => <span key={i} data-letter className="inline-block">{l}</span>)}
                </span>
              ))}
            </h1>
            <p data-late className="mt-10 max-w-[18em] text-title text-balance">{me.role}</p>
            <p data-late className="mt-4 max-w-[34rem] text-soft text-pretty">{me.intro}</p>
            <div data-late className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className="pill bg-ink text-paper hover:bg-red">See my work</a>
              <a href={me.cv} download className="pill hover:bg-ink hover:text-paper">Download CV</a>
              <Socials hover="hover:bg-ink hover:text-paper" />
            </div>
          </div>
          <Portrait />
        </section>

        <section id="work" aria-label="Work" className="scroll-mt-6">
          <div>{projects.filter((p) => p.home).map((p) => <Row key={p.slug} project={p} />)}</div>
          <div className="wrap pt-[clamp(2.5rem,5vw,4.5rem)]">
            <Link href="/projects" className="more group inline-flex flex-wrap items-center gap-x-6 gap-y-4 rounded-full">
              <span className="pill bg-ink text-paper group-hover:bg-red">See more projects</span>
              <span className="flex">{projects.filter((p) => !p.home).map((p) => <Logo key={p.slug} slug={p.slug} className="size-12" />)}</span>
            </Link>
          </div>
        </section>

        <section id="services" className="wrap scroll-mt-6 pt-section">
          <h2 className="text-display">What I can build for you</h2>
          <p className="mt-4 mb-10 max-w-[36rem] text-soft text-pretty">I am a freelance web developer in Mostaganem, Algeria, and I work remotely with people anywhere in the world.</p>
          <ServiceTiles />
          <Link href="/services" className="pill mt-10 bg-ink text-paper hover:bg-red">See all services</Link>
        </section>

        <section className="wrap py-section">
          <p data-read className="max-w-[19em] text-display text-balance"><Words text={me.about[0]} /></p>
          <Link className="pill mt-10 hover:bg-ink hover:text-paper" href="/about">More about me</Link>
          <h2 className="mt-section mb-10 text-title">What I work with</h2>
          <Skills />
        </section>
      </main>
      <Contact />
      <Reveal />
    </>
  );
}
