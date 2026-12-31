import Contact from "@/components/Contact";
import Film from "@/components/Film";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Row from "@/components/Row";
import ServiceTiles from "@/components/ServiceTiles";
import Table from "@/components/Table";
import { me, projects } from "@/content";
import { JsonLd, meta, personData, serviceData } from "@/seo";
import { frenchLines, servicePath, services, type Service } from "@/services";

export const serviceMeta = (s: Service, french = false) => {
  const t = french ? s.fr : s.en;
  return meta({ title: `${t.title} | ${me.fullName}`, description: t.description, path: servicePath(s, french), image: french ? "fr" : "home", french, languages: { en: servicePath(s), fr: servicePath(s, true) } });
};

export default function ServicePage({ service: s, french = false }: { service: Service; french?: boolean }) {
  const t = french ? s.fr : s.en;
  const shown = s.projects.map((slug) => projects.find((p) => p.slug === slug)!);
  return (
    <div lang={french ? "fr" : undefined}>
      <JsonLd data={[personData, ...serviceData(s, french)]} />
      <main>
        <div style={{ "--c": s.color, "--i": s.ink } as React.CSSProperties} className="bg-(--c) text-(--i)">
          <Nav french={french} other={servicePath(s, !french)} />
          <section id="main" className="mx-auto grid max-w-[100rem] items-center md:min-h-[calc(100svh-5.5rem)] lg:grid-cols-[6fr_7fr]">
            <div className="px-gutter pt-6 pb-10 lg:pr-0">
              <h1 data-late className="text-display">{t.h1}</h1>
              <p data-late className="mt-7 max-w-[32rem] text-pretty">{t.intro}</p>
              <a data-late href="#contact" className="pill mt-8 border-(--i) bg-(--i) text-(--c) hover:bg-transparent hover:text-(--i)">{french ? "Parler de votre projet" : "Tell me about your project"}</a>
            </div>
            <Film name={s.film} french={french} className="max-lg:mx-auto max-lg:max-w-[46rem]" />
          </section>
        </div>

        <section className="wrap py-section">
          <h2 className="mb-12 text-display">{french ? "Ce que je peux faire" : "What I can build"}</h2>
          <ul className="grid gap-x-16 gap-y-12 md:grid-cols-2">
            {t.can.map(([k, v]) => (
              <li key={k} className="border-t border-ink/35 pt-5">
                <h3 className="text-title">{k}</h3>
                <p className="mt-3 max-w-[34rem] text-soft text-pretty">{v}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <div className="wrap mb-10">
            <h2 className="text-display">{french ? "Essayez avant de m’écrire" : "Try my work first"}</h2>
            <p className="mt-5 max-w-[36rem] text-soft text-pretty">{t.proof}</p>
          </div>
          {shown.map((p) => <Row key={p.slug} project={french ? { ...p, line: frenchLines[p.slug] } : p} go={french ? "Voir le projet (en anglais)" : undefined} />)}
        </section>

        <section className="wrap py-section">
          <h2 className="mb-12 text-display">{french ? "Vos questions" : "Questions you may have"}</h2>
          <Table rows={t.faq} />
          <h2 className="mt-section mb-10 text-title">{french ? "Autres services" : "Other services"}</h2>
          <ServiceTiles french={french} except={s} />
        </section>
      </main>
      <Contact french={french} need={services.indexOf(s)} />
      <Reveal />
    </div>
  );
}
