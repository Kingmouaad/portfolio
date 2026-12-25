import Socials from "@/components/Icons";
import Words from "@/components/Words";
import { me } from "@/content";

export default function Contact({ french = false }: { french?: boolean }) {
  return (
    <footer id="contact" className="bg-red text-blush">
      <div className="wrap py-section">
        <h2 data-read className="text-name"><Words text={french ? "Travaillons ensemble" : "Let’s work together"} /></h2>
        <div className="mt-[clamp(3rem,6vw,5.5rem)] flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <div>
            <p className="max-w-md">{french ? "Je cherche un emploi en développement logiciel, en ingénierie des données ou en data science, et je suis disponible en freelance." : me.status}</p>
            <a className="mt-3 inline-block py-2 text-[length:min(var(--text-title),6.2vw)] underline decoration-1 underline-offset-[0.2em] hover:decoration-2" href={`mailto:${me.email}`}>{me.email}</a>
          </div>
          <Socials hover="hover:bg-blush hover:text-red" className="[&_.icon-btn]:size-16 [&_svg]:size-7" />
        </div>
      </div>
    </footer>
  );
}
