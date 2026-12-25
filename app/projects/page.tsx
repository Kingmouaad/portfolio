import Contact from "@/components/Contact";
import Drawer from "@/components/Drawer";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { me, projects } from "@/content";
import { JsonLd, meta, projectListData } from "@/seo";

export const metadata = meta({
  title: `Web and data projects | ${me.fullName}`,
  path: "/projects",
  description: `Everything I have built so far: ${projects.map((p) => p.title).join(", ")}.`,
});

export default function Projects() {
  return (
    <>
      <JsonLd data={[projectListData]} />
      <Nav />
      <main id="main">
        <div className="wrap pt-6 pb-[clamp(2.5rem,5vw,4.5rem)]">
          <h1 data-late className="text-display">Everything I have built so far</h1>
          <p data-late className="mt-5 max-w-[30rem] text-soft text-pretty">One folder for each project. Pick a tab, or keep scrolling and they open one by one.</p>
        </div>
        <Drawer />
      </main>
      <Contact />
      <Reveal />
    </>
  );
}
