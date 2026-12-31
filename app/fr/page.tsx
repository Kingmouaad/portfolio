import Link from "next/link";
import Contact from "@/components/Contact";
import Socials from "@/components/Icons";
import Nav from "@/components/Nav";
import Portrait from "@/components/Portrait";
import Reveal from "@/components/Reveal";
import Row from "@/components/Row";
import ServiceTiles from "@/components/ServiceTiles";
import { me, projects } from "@/content";
import { frenchLines as lines } from "@/services";
import { homes, JsonLd, meta, personData, site, websiteData } from "@/seo";

const title = "Mouaad Benmalti | Développeur web freelance en Algérie";
const description = "Ingénieur logiciel et développeur web à Mostaganem, disponible en freelance en Algérie et à distance dans le monde entier : sites web, applications, tableaux de bord et chatbots.";

export const metadata = meta({ title, description, path: "/fr", image: "fr", french: true, languages: homes });

export default function French() {
  return (
    <div lang="fr">
      <JsonLd data={[personData, websiteData, { "@type": "ProfilePage", url: `${site}/fr`, name: title, inLanguage: "fr", mainEntity: { "@id": `${site}/#person` } }]} />
      <Nav french />
      <main id="main">
        <section className="wrap grid items-start gap-x-[clamp(2rem,5vw,5rem)] gap-y-10 pt-4 pb-section md:grid-cols-[1fr_minmax(17rem,29vw)] md:pb-16">
          <div>
            <h1 className="text-[length:min(var(--text-name),16.5vw)] leading-[0.88] tracking-[-0.045em] text-balance">Développeur web à Mostaganem</h1>
            <p data-late className="mt-10 max-w-[34rem] text-title text-balance">Je m’appelle {me.fullName}. Ingénieur logiciel, je conçois des applications complètes, de la base de données à l’écran.</p>
            <p data-late className="mt-4 max-w-[34rem] text-soft text-pretty">J’étudie à l’université et je travaille entre le développement logiciel, l’ingénierie des données et la data science. Je suis disponible en freelance à Mostaganem et à distance dans le monde entier. Mon nom s’écrit aussi Benmalti Mouaad ou Mouad Benmalti, et <span lang="ar" dir="rtl" className="whitespace-nowrap">{me.arabicName}</span> en arabe.</p>
            <div data-late className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#contact" className="pill bg-ink text-paper hover:bg-red">Parler de votre projet</a>
              <a href={me.cv} download className="pill hover:bg-ink hover:text-paper">Mon CV (en anglais)</a>
              <Socials hover="hover:bg-ink hover:text-paper" />
            </div>
          </div>
          <Portrait />
        </section>

        <section className="wrap pb-section">
          <h2 className="mb-10 text-display">Ce que je peux créer pour vous</h2>
          <ServiceTiles french />
          <Link href="/fr/services" className="pill mt-10 bg-ink text-paper hover:bg-red">Voir tous les services</Link>
        </section>

        <section id="work" aria-label="Projets">
          <h2 className="wrap mb-10 text-title">Des projets que vous pouvez essayer</h2>
          {projects.filter((p) => lines[p.slug]).map((p) => <Row key={p.slug} project={{ ...p, line: lines[p.slug] }} go="Voir le projet (en anglais)" />)}
        </section>
      </main>
      <Contact french />
      <Reveal />
    </div>
  );
}
