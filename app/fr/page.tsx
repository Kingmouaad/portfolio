import Contact from "@/components/Contact";
import Socials from "@/components/Icons";
import Nav from "@/components/Nav";
import Portrait from "@/components/Portrait";
import Reveal from "@/components/Reveal";
import Row from "@/components/Row";
import Table from "@/components/Table";
import { me, projects } from "@/content";
import { JsonLd, meta, personData, site, websiteData } from "@/seo";

const title = "Développeur web à Mostaganem, Algérie | Mouaad Benmalti";
const description = "Ingénieur logiciel et développeur web à Mostaganem, disponible en freelance dans toute l’Algérie : sites web, applications de gestion, tableaux de bord et chatbots.";

export const metadata = meta({ title, description, path: "/fr", image: "fr", french: true });

const lines: Record<string, string> = {
  "cafeteria-ai": "Un assistant pour la cafétéria du campus, qui répond à partir de vraies données.",
  "pdf-vocabulary-reader": "Un lecteur de PDF pour Windows qui transforme un livre technique en vocabulaire à retenir.",
  majlis: "Un réseau social calme : les messages dans l’ordre, sans algorithme.",
  prism: "Un chat IA qui découpe une question en quatre points de vue, puis les réunit.",
  fatoora: "La facturation des auto-entrepreneurs algériens, au centime près.",
  marfa3: "Une bibliothèque où l’on range, lit et commente ses livres.",
  cadence: "Un tableau de bord qui montre qui s’inscrit, qui paie et qui part.",
  lumina: "Un magazine où chacun peut écrire, en anglais ou en arabe.",
  plate: "Une boutique de mode avec huit pièces numérotées, et pas une de plus.",
};

const services: [string, string][] = [
  ["Sites web et boutiques en ligne", "Des sites rapides, lisibles sur téléphone comme sur ordinateur, à l’image de PLATE et de Lumina."],
  ["Applications de gestion", "Factures, clients, paiements, comptes utilisateurs. Fatoora, par exemple, suit le chiffre d’affaires à déclarer chaque mois à l’ANAE."],
  ["Tableaux de bord", "Vos ventes et vos inscriptions en graphiques clairs, à partir de votre base de données. C’est le sujet de Cadence."],
  ["Chatbots et intelligence artificielle", "Un assistant qui répond aux questions fréquentes avec vos propres réponses, sans rien inventer, comme Cafeteria AI."],
];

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
            <p data-late className="mt-4 max-w-[34rem] text-soft text-pretty">J’étudie à l’université et je travaille entre le développement logiciel, l’ingénierie des données et la data science. Je suis disponible en freelance à Mostaganem et à distance dans toute l’Algérie. Mon nom s’écrit aussi Benmalti Mouaad ou Mouad Benmalti, et <span lang="ar" dir="rtl" className="whitespace-nowrap">{me.arabicName}</span> en arabe.</p>
            <div data-late className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#contact" className="pill bg-ink text-paper hover:bg-red">Parler de votre projet</a>
              <a href={me.cv} download className="pill hover:bg-ink hover:text-paper">Mon CV (en anglais)</a>
              <Socials hover="hover:bg-ink hover:text-paper" />
            </div>
          </div>
          <Portrait />
        </section>

        <section className="wrap pb-section">
          <h2 className="mb-10 text-title">Ce que je peux créer pour vous</h2>
          <Table rows={services} />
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
