import { me } from "@/content";

export default function Contact() {
  return (
    <footer id="contact" className="bg-ink text-paper">
      <div className="wrap grid gap-10 py-[clamp(4rem,7vw,6.5rem)] md:grid-cols-[7fr_5fr] md:items-end">
        <div>
          <h2 className="text-display">Let’s work together</h2>
          <p className="mt-5 max-w-md text-[#b9bcc1]">{me.status}</p>
        </div>
        <ul className="flex flex-wrap gap-x-8 gap-y-1 text-lg md:justify-end">
          {me.email && <li><a className="link" href={`mailto:${me.email}`}>{me.email}</a></li>}
          {me.linkedin && <li><a className="link" href={me.linkedin}>LinkedIn</a></li>}
          <li><a className="link" href={me.github}>GitHub</a></li>
          {me.cv && <li><a className="link" href={me.cv}>Download CV</a></li>}
        </ul>
      </div>
    </footer>
  );
}
