import Contact from "@/components/Contact";
import Nav from "@/components/Nav";
import Portrait from "@/components/Portrait";
import Reveal from "@/components/Reveal";
import Skills from "@/components/Skills";
import Table from "@/components/Table";
import { me } from "@/content";
import { JsonLd, meta, personData, site } from "@/seo";

export const metadata = meta({ title: `About ${me.fullName}, software engineer in Mostaganem`, description: `${me.about[0]} ${me.status}`, path: "/about" });

export default function About() {
  const [first, ...rest] = me.about;
  return (
    <>
      <JsonLd data={[personData, { "@type": "ProfilePage", url: `${site}/about`, name: `About ${me.fullName}`, inLanguage: "en", mainEntity: { "@id": `${site}/#person` } }]} />
      <Nav />
      <main id="main" className="wrap pt-6 pb-section">
        <div className="grid items-start gap-x-[clamp(2rem,6vw,6rem)] gap-y-12 md:grid-cols-[minmax(16rem,5fr)_7fr]">
          <Portrait />
          <div>
            <h1 className="text-display">{first}</h1>
            <div className="mt-8 grid max-w-[36rem] gap-5 text-soft">{rest.map((t) => <p key={t}>{t}</p>)}
              <p>My name is {me.fullName} (<span lang="ar" dir="rtl" className="whitespace-nowrap">{me.arabicName}</span>). You may also see it written Benmalti Mouaad, Mouad Benmalti or Mouaad Ben Malti, and on GitHub I am Kingmouaad.</p>
            </div>
            <h2 className="mt-14 mb-5 text-title">Experience</h2>
            <Table rows={me.experience} />
          </div>
        </div>
        <h2 className="mt-section mb-10 text-title">What I work with</h2>
        <Skills />
      </main>
      <Contact />
      <Reveal />
    </>
  );
}
