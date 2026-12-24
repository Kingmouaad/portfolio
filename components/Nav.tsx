import Link from "next/link";
import { me } from "@/content";

const item = "py-2.5 text-soft transition-colors hover:text-ink";

export default function Nav() {
  return (
    <header className="wrap flex h-nav items-center justify-between gap-4">
      <Link href="/" className="py-2.5 font-medium whitespace-nowrap">{me.fullName}</Link>
      <nav aria-label="Main" className="flex gap-4 md:gap-8">
        <Link href="/#work" className={item}>Work</Link>
        <Link href="/about" className={item}>About</Link>
        <a href="#contact" className={item}>Contact</a>
        {me.cv && <a href={me.cv} className={item}>CV</a>}
      </nav>
    </header>
  );
}
