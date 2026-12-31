"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { me } from "@/content";

const words = {
  en: {
    need: "What do you need?", needs: ["Website", "Web app", "Dashboard", "AI chatbot", "A person to hire", "Something else"],
    name: "Your name", email: "Your email", message: "Tell me about it", hint: "What it is for, what it should do, and when you need it. A budget helps, if you have one.",
    send: "Send message", sending: "Sending…",
    bad: { name: "Please write your name.", email: "Please check this address, so I can answer you.", message: "Please write a sentence or two (10 letters at least)." } as Record<string, string>,
    busy: "That is a lot of messages in one minute. Please wait a little and send it again.", fail: "Your message was not sent. Your text is still here: try again, or write to",
    done: (n: string) => `Thank you, ${n}.`, next: (e: string) => `Your message is in my inbox. I will answer at ${e}.`, again: "Write another message",
  },
  fr: {
    need: "De quoi avez-vous besoin ?", needs: ["Site web", "Application web", "Tableau de bord", "Chatbot IA", "Recruter quelqu’un", "Autre chose"],
    name: "Votre nom", email: "Votre e-mail", message: "Parlez-moi de votre projet", hint: "À quoi il sert, ce qu’il doit faire et pour quand. Un budget aide, si vous en avez un.",
    send: "Envoyer", sending: "Envoi…",
    bad: { name: "Écrivez votre nom, s’il vous plaît.", email: "Vérifiez cette adresse pour que je puisse vous répondre.", message: "Écrivez une phrase ou deux (10 lettres au moins)." } as Record<string, string>,
    busy: "Cela fait beaucoup de messages en une minute. Attendez un peu, puis renvoyez-le.", fail: "Votre message n’est pas parti. Votre texte est encore là : réessayez, ou écrivez à",
    done: (n: string) => `Merci, ${n}.`, next: (e: string) => `Votre message est dans ma boîte. Je vous répondrai à ${e}.`, again: "Écrire un autre message",
  },
};

const field = "mt-2 w-full rounded-xl border border-blush/45 bg-blush/8 px-4 py-3 text-blush transition-colors placeholder:text-blush/65 hover:border-blush/80 focus:border-blush focus:bg-blush/15 aria-invalid:border-[#ffc36b]";

/** need: the place in the list of the service this page is about. */
export default function ContactForm({ french = false, need }: { french?: boolean; need?: number }) {
  const w = words[french ? "fr" : "en"];
  const [state, setState] = useState<"idle" | "sending" | "busy" | "fail">("idle");
  const [wrong, setWrong] = useState("");
  const [sent, setSent] = useState<{ name: string; email: string } | null>(null);
  const thanks = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (sent) thanks.current!.focus(); }, [sent]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (k: string) => String(data.get(k) ?? "").trim();
    const blame = (k: string) => { setState("idle"); setWrong(k); form.querySelector<HTMLElement>(`[name=${k}]`)!.focus(); };
    // The same rules are checked again in worker/index.ts, because a browser can be bypassed.
    if (!value("name")) return blame("name");
    if (!form.querySelector<HTMLInputElement>("[name=email]")!.validity.valid || !/@.+\../.test(value("email"))) return blame("email");
    if (value("message").length < 10) return blame("message");
    setWrong("");
    setState("sending");
    data.set("page", location.pathname);
    // URL-encoded and not multipart: it is smaller, and has no file part to worry about.
    const res = await fetch("/api/contact", { method: "POST", body: new URLSearchParams(data as unknown as Record<string, string>) }).catch(() => null);
    if (res?.ok) { setSent({ name: value("name"), email: value("email") }); return setState("idle"); }
    const reason = res?.status === 400 ? await res.text() : "";
    if (w.bad[reason]) return blame(reason);
    setState(res?.status === 429 ? "busy" : "fail");
  }

  if (sent) {
    return (
      <div className="self-center">
        <svg viewBox="0 0 120 80" className="letter w-40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true">
          <path className="letter-trail" pathLength="1" d="M2 70c22 6 34-14 22-20s-16 14 6 12 26-14 34-20" strokeLinecap="round" />
          <path className="letter-plane" d="M116 6 62 32l14 8zM116 6 76 40l4 22 12-13zM76 40l16 9" />
        </svg>
        <h3 ref={thanks} tabIndex={-1} className="mt-6 text-display outline-none">{w.done(sent.name)}</h3>
        <p className="mt-4 max-w-md">{w.next(sent.email)}</p>
        <button type="button" onClick={() => setSent(null)} className="pill mt-8 cursor-pointer hover:bg-blush hover:text-red">{w.again}</button>
      </div>
    );
  }

  const input = (name: "name" | "email" | "message") => ({
    id: `contact-${name}`, name, required: true, className: field, onInput: () => wrong === name && setWrong(""),
    "aria-invalid": wrong === name || undefined, "aria-describedby": wrong === name ? `contact-${name}-wrong` : undefined,
  });
  const problem = (name: string) => wrong === name && <p id={`contact-${name}-wrong`} className="mt-1.5 text-[1.05rem] text-[#ffd79a]">{w.bad[name]}</p>;

  return (
    <form onSubmit={submit} action="/api/contact" method="post" noValidate className="grid gap-6">
      <fieldset>
        <legend className="mb-3">{w.need}</legend>
        <div className="flex flex-wrap gap-2.5">
          {w.needs.map((n, i) => (
            <label key={n} className="pill cursor-pointer border-blush/45 px-4 hover:border-blush has-checked:border-blush has-checked:bg-blush has-checked:text-red has-focus-visible:outline-2 has-focus-visible:outline-offset-4">
              <input type="radio" name="need" value={n} defaultChecked={i === need} className="sr-only" />{n}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-6 sm:grid-cols-2">
        <div><label htmlFor="contact-name">{w.name}</label><input {...input("name")} autoComplete="name" maxLength={100} />{problem("name")}</div>
        <div><label htmlFor="contact-email">{w.email}</label><input {...input("email")} type="email" autoComplete="email" maxLength={200} />{problem("email")}</div>
      </div>
      <div><label htmlFor="contact-message">{w.message}</label><textarea {...input("message")} rows={5} maxLength={5000} placeholder={w.hint} />{problem("message")}</div>
      {/* a trap for robots: people never see it */}
      <div className="absolute left-[-999rem]" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button disabled={state === "sending"} className="pill min-h-14 cursor-pointer border-blush bg-blush px-8 text-lg text-red hover:bg-transparent hover:text-blush disabled:cursor-wait disabled:opacity-70">{state === "sending" ? w.sending : w.send}</button>
        <p role="status" className="max-w-md text-[1.05rem]">{state === "busy" && w.busy}{state === "fail" && <>{w.fail} <a className="underline" href={`mailto:${me.email}`}>{me.email}</a>.</>}</p>
      </div>
    </form>
  );
}
