import type { Metadata } from "next";
import Contact from "@/components/Contact";
import Nav from "@/components/Nav";
import Table from "@/components/Table";
import { me } from "@/content";

export const metadata: Metadata = { title: "About", description: me.about[0] };

export default function About() {
  const [first, ...rest] = me.about;
  const row = "mt-[clamp(3.5rem,6vw,5.5rem)] grid gap-x-16 gap-y-6 md:grid-cols-[4fr_8fr]";
  return (
    <>
      <Nav />
      <main id="main" className="wrap pt-[clamp(2.5rem,6vw,5.5rem)] pb-section">
        <h1 className="max-w-[19em] text-display">{first}</h1>
        <section className={row}>
          <h2 className="text-title">About me</h2>
          <div className="grid max-w-[40rem] gap-5 text-[1.15rem] text-soft">{rest.map((t) => <p key={t}>{t}</p>)}</div>
        </section>
        <section className={row}>
          <h2 className="text-title">Experience</h2>
          <Table rows={me.experience} />
        </section>
        <section className={row}>
          <h2 className="text-title">What I work with</h2>
          <Table rows={me.skills} />
        </section>
      </main>
      <Contact />
    </>
  );
}
