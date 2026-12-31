import Link from "next/link";
import Contact from "@/components/Contact";
import Film from "@/components/Film";
import Logo from "@/components/Logo";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { me, projects } from "@/content";
import { JsonLd, meta, personData, servicesData } from "@/seo";
import { hub, servicePath, services } from "@/services";

export const servicesMeta = (french = false) => {
  const t = french ? hub.fr : hub.en;
  return meta({ title: `${t.title} | ${me.fullName}`, description: t.description, path: french ? "/fr/services" : "/services", image: french ? "fr" : "home", french, languages: { en: "/services", fr: "/fr/services" } });
};

export default function ServicesPage({ french = false }: { french?: boolean }) {
  const t = french ? hub.fr : hub.en;
  return (
    <div lang={french ? "fr" : undefined}>
      <JsonLd data={[personData, ...servicesData(french)]} />
      <Nav french={french} other={french ? "/services" : "/fr/services"} />
      <main id="main">
        <section className="wrap pt-6 pb-[clamp(3rem,6vw,5.5rem)]">
          <h1 data-late className="max-w-[12em] text-display">{t.h1}</h1>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
            <p data-late className="max-w-[34rem] text-soft text-pretty">{t.intro}</p>
            <a data-late href="#contact" className="pill bg-ink text-paper hover:bg-red">{french ? "Parler de votre projet" : "Tell me about your project"}</a>
          </div>
        </section>

        <section aria-label="Services">
          {services.map((s, i) => {
            const text = french ? s.fr : s.en;
            return (
              <article key={s.film} style={{ "--c": s.color, "--i": s.ink } as React.CSSProperties} className="panel bg-(--c) text-(--i)">
                <div className={`mx-auto grid max-w-[100rem] items-center md:grid-cols-2 ${i % 2 ? "md:[&>:first-child]:order-2" : ""}`}>
                  <Film name={s.film} french={french} />
                  <div className="px-gutter py-12">
                    <h2 className="text-display">{text.name}</h2>
                    <p className="mt-5 max-w-[32rem] text-pretty">{text.intro}</p>
                    <Link href={servicePath(s, french)} className="pill mt-7 hover:bg-(--i) hover:text-(--c)">{french ? "Voir ce service" : "See this service"}<span className="sr-only">: {text.title}</span></Link>
                    <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
                      {s.projects.map((slug) => projects.find((p) => p.slug === slug)!).map((p) => (
                        <li key={p.slug}><Link href={`/work/${p.slug}`} className="flex items-center gap-3 underline-offset-[0.3em] hover:underline"><Logo slug={p.slug} className="size-11" />{p.title}</Link></li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <section className="wrap py-section">
          <h2 className="max-w-[14em] text-display">{t.how}</h2>
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps.map(([title, text], i) => (
              <li key={title} className="border-t border-ink/35 pt-5">
                <span aria-hidden="true" className="text-display text-red">{i + 1}</span>
                <h3 className="mt-4 text-title">{title}</h3>
                <p className="mt-3 text-soft text-pretty">{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Contact french={french} />
      <Reveal />
    </div>
  );
}
