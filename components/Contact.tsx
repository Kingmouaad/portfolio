import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Socials from "@/components/Icons";
import Words from "@/components/Words";
import { me } from "@/content";
import { servicePath, services } from "@/services";

export default function Contact({ french = false, need }: { french?: boolean; need?: number }) {
  const t = french ? "fr" : "en";
  const pages = [
    [french ? "/fr/services" : "/services", "Services"],
    ...services.map((s) => [servicePath(s, french), s[t].name]),
    ["/projects", french ? "Projets" : "Projects"],
    ["/about", french ? "À propos" : "About"],
  ];
  return (
    <footer id="contact" className="overflow-clip bg-red text-blush">
      <div className="wrap pt-section pb-10">
        <h2 data-read className="text-name"><Words text={french ? "Travaillons ensemble" : "Let’s work together"} /></h2>
        <div className="mt-[clamp(3rem,6vw,5.5rem)] grid gap-x-[clamp(3rem,7vw,8rem)] gap-y-14 lg:grid-cols-[5fr_7fr]">
          <div className="flex flex-col items-start gap-8">
            <p className="max-w-md text-title text-pretty">{french ? "Dites-moi ce que vous voulez créer. Je lis chaque message moi-même." : "Tell me what you want to build. I read every message myself."}</p>
            <div>
              <p>{french ? "Ou écrivez-moi directement :" : "Or write to me directly:"}</p>
              <a className="inline-block py-2 text-[length:min(1.6rem,6.2vw)] underline decoration-1 underline-offset-[0.2em] hover:decoration-2" href={`mailto:${me.email}`}>{me.email}</a>
            </div>
            <Socials hover="hover:bg-blush hover:text-red" />
            <p className="max-w-md opacity-85">{french ? "Je cherche aussi un emploi en développement logiciel, en ingénierie des données ou en data science." : "I am also looking for a job in software, data engineering or data science."}</p>
          </div>
          <ContactForm french={french} need={need} />
        </div>
        <nav aria-label={french ? "Toutes les pages" : "All pages"} className="mt-section border-t border-blush/30 pt-6">
          <ul className="flex flex-wrap gap-x-7 font-sans text-base">
            {pages.map(([href, name]) => <li key={href}><Link href={href} className="inline-block py-2 underline-offset-[0.35em] hover:underline">{name}</Link></li>)}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
