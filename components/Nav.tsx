import Link from "next/link";
import Owl from "@/components/Owl";
import { me } from "@/content";

const item = "py-2.5 underline-offset-[0.35em] hover:underline";

export default function Nav({ french = false }: { french?: boolean }) {
  return (
    <header className="wrap flex h-[5.5rem] items-center justify-between gap-4 font-sans text-base font-medium">
      <Link href={french ? "/fr" : "/"} className="flex items-center gap-3 whitespace-nowrap"><Owl /><span className="max-sm:sr-only">{me.fullName}</span></Link>
      <nav aria-label={french ? "Principal" : "Main"} className="flex gap-4 md:gap-8">
        <Link href="/projects" className={item}>{french ? "Projets" : "Projects"}</Link>
        <Link href="/about" className={item}>{french ? "À propos" : "About"}</Link>
        <a href="#contact" className={item}>Contact</a>
        {me.cv && <a href={me.cv} download className={item}>CV</a>}
        <Link href={french ? "/" : "/fr"} hrefLang={french ? "en" : "fr"} lang={french ? "en" : "fr"} aria-label={french ? "English version" : "Version française"} className={item}>{french ? "EN" : "FR"}</Link>
      </nav>
    </header>
  );
}
