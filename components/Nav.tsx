import Link from "next/link";
import Owl from "@/components/Owl";
import { me } from "@/content";

const item = "py-2.5 underline-offset-[0.35em] hover:underline";

export default function Nav() {
  return (
    <header className="wrap flex h-[5.5rem] items-center justify-between gap-4 font-sans text-base font-medium">
      <Link href="/" className="flex items-center gap-3 whitespace-nowrap"><Owl /><span className="max-sm:sr-only">{me.fullName}</span></Link>
      <nav aria-label="Main" className="flex gap-4 md:gap-8">
        <Link href="/projects" className={item}>Projects</Link>
        <Link href="/about" className={item}>About</Link>
        <a href="#contact" className={item}>Contact</a>
        {me.cv && <a href={me.cv} className={item}>CV</a>}
      </nav>
    </header>
  );
}
