"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type Build = (tl: gsap.core.Timeline, q: (s: string) => HTMLElement[]) => void;
const pop = { scale: 0.6, opacity: 0, duration: 0.5, ease: "back.out(1.6)" };
const rise = { y: "1.6em", opacity: 0, duration: 0.55, ease: "power3.out" };

/* ---------- Cafeteria AI: one real question through the three layers ---------- */
const dots = [[4, 3], [8, 7], [3, 10], [12, 2], [19, 3], [23, 8], [21, 12], [8, 13], [25, 2]];
const intents = [["Menu", 30], ["Hours", 16], ["FAQ", 88], ["Feedback", 12], ["Out of scope", 22]] as const;
function Cafeteria() {
  return (
    <>
      <div className="q abs card right-0 top-0 rounded-br-[0.2em] px-[1.1em] py-[0.7em]">Is the food halal?</div>
      <div className="rules abs inset-x-0 top-[5.5em] grid gap-[0.8em]">
        {["today · menu · lunch", "open · close · hours", "hello · thanks"].map((r) => (
          <div key={r} className="rule card flex justify-between px-[1.2em] py-[0.9em]"><span>{r}</span><b className="no font-medium text-[#a33a25]">no match</b></div>
        ))}
      </div>
      <div className="cls abs card inset-x-0 top-[5.5em] grid gap-[0.75em] p-[1.4em]">
        {intents.map(([n, w]) => (
          <div key={n} className="grid grid-cols-[7em_1fr] items-center"><span>{n}</span><span className="h-[0.9em] rounded-full bg-[#1a232914]"><i className={`meter abs inset-y-0 left-0 rounded-full ${n === "FAQ" ? "bg-[#d18f08]" : "bg-[#1a232940]"}`} style={{ width: `${w}%` }} /></span></div>
        ))}
      </div>
      <div className="vec abs card inset-x-0 top-[5.5em] h-[15em]">
        <svg className="abs inset-0 size-full" viewBox="0 0 28 15" aria-hidden="true">
          <path className="near" d="M13.5 8 17 6" stroke="#d18f08" strokeWidth=".18" pathLength="1" strokeDasharray="1" />
          {dots.map(([x, y]) => <circle key={`${x}-${y}`} className="pt" cx={x} cy={y} r=".38" fill="#1a232955" />)}
          <circle className="hit" cx="17" cy="6" r=".55" fill="#d18f08" />
          <circle className="you" cx="13.5" cy="8" r=".55" fill="#1a2329" />
        </svg>
        <span className="lab abs left-[8em] top-[8.9em]">your question</span>
        <span className="lab abs left-[16em] top-[3.7em]">closest answer</span>
      </div>
      <div className="ans abs left-0 top-[6em] w-[22em] rounded-[0.8em] rounded-bl-[0.2em] bg-[#241a04] px-[1.3em] py-[1em] text-[1.25em] text-[#f0b431]">Yes. All meat served in the cafeteria is halal-certified.</div>
    </>
  );
}
const cafeteria: Build = (tl) => {
  tl.addLabel("s0").from(".q", { ...rise, y: "3em" })
    .to({}, { duration: 1.0 }).addLabel("s1").from(".rule", { ...rise, stagger: 0.12 }).from(".no", { opacity: 0, x: "-1em", duration: 0.3, stagger: 0.3 }).to(".rules", { opacity: 0, x: "-3em", duration: 0.4 }, "+=0.9")
    .addLabel("s2").from(".cls", rise).from(".meter", { scaleX: 0, transformOrigin: "0 50%", duration: 1, ease: "expo.out", stagger: 0.08 }).to(".cls", { opacity: 0, x: "-3em", duration: 0.4 }, "+=1")
    .addLabel("s3").from(".vec", rise).from(".pt", { scale: 0, transformOrigin: "50% 50%", duration: 0.4, stagger: 0.04 }, "-=0.2").from(".you", { y: -12, opacity: 0, duration: 0.7, ease: "bounce.out" }).from(".near", { strokeDashoffset: 1, duration: 0.5 }).from(".hit", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(3)" }).from(".lab", { opacity: 0, duration: 0.3 }).to(".vec", { opacity: 0, x: "-3em", duration: 0.4 }, "+=1.2")
    .addLabel("s4").from(".ans", { ...pop, transformOrigin: "0 100%" }).to({}, { duration: 1.6 });
};

/* ---------- PDF Vocabulary Reader: meet, look up, save, review ---------- */
function Reader() {
  return (
    <>
      <div className="page abs card inset-x-[2em] top-0 h-[25em] overflow-hidden p-[2em] font-serif text-[1.05em]">
        <b className="block text-[1.5em] font-medium">Chapter 2</b>
        <div className="mt-[1em] grid gap-[0.8em]"><div className="bar" /><div className="bar w-[82%]" /></div>
        <p className="mt-[1em] text-[1.15em]">A cache hides the <span className="word inline-block"><i className="mark abs -inset-x-[0.15em] inset-y-0 rounded-[0.2em] bg-[#f3cf7a]" /><span>latency</span><i className="under abs inset-x-0 -bottom-[0.05em] h-[0.12em] bg-[#c2571f]" /></span> of the disk.</p>
        <div className="mt-[1em] grid gap-[0.8em]"><div className="bar" /><div className="bar w-[90%]" /><div className="bar w-[60%]" /></div>
      </div>
      <div className="pop abs left-[7em] top-[11.4em] w-[18em] rounded-[0.8em] bg-[#12201e] p-[1.2em] text-[#e6f0ec] shadow-2xl">
        <div className="line flex items-baseline justify-between"><b className="text-[1.3em] font-medium">latency</b><span className="opacity-70">/ˈleɪtənsi/</span></div>
        <p className="line mt-[0.5em]">The delay before data arrives.</p>
        <p className="line mt-[0.3em] text-right text-[1.2em] text-[#f3cf7a]" lang="ar" dir="rtl">زمن الوصول</p>
        <p className="line mt-[0.4em] opacity-75">Here: the disk is slow to answer, and the cache hides it.</p>
        <span className="save mt-[0.9em] block rounded-[0.5em] bg-[#e8986a] py-[0.5em] text-center text-[#2a1408]">Save word</span>
      </div>
      <div className="deck abs inset-x-[4em] top-[6.5em] h-[12em]">
        <div className="abs inset-0 translate-x-[1em] translate-y-[1em] rounded-[0.8em] bg-[#2f6660]" />
        <div className="front card abs inset-0 grid place-content-center text-center"><b className="text-[2.2em] font-medium">latency</b><span className="opacity-60">Do you remember it?</span></div>
        <div className="back abs inset-0 grid place-content-center rounded-[0.8em] bg-[#f3cf7a] px-[2em] text-center text-[#2a1f05]"><b className="text-[1.7em] leading-[1.15] font-medium">The delay before data arrives</b><span>Chapter 2</span></div>
      </div>
    </>
  );
}
const reader: Build = (tl) => {
  tl.addLabel("s0").from(".page", { y: "5em", opacity: 0, rotation: 2, duration: 0.8, ease: "power3.out" }).from(".page .bar", { scaleX: 0, transformOrigin: "0 50%", duration: 0.5, stagger: 0.06 }, "-=0.4")
    .to({}, { duration: 0.9 }).addLabel("s1").from(".mark", { scaleX: 0, transformOrigin: "0 50%", duration: 0.4 }).from(".pop", { ...pop, transformOrigin: "30% 0%" }, "+=0.1").from(".pop .line", { opacity: 0, y: "0.6em", duration: 0.35, stagger: 0.25 })
    .to({}, { duration: 1.0 }).addLabel("s2").to(".save", { scale: 0.92, duration: 0.12, yoyo: true, repeat: 1 }).to(".pop", { scale: 0.1, x: "-3em", y: "-6em", opacity: 0, duration: 0.5, ease: "power2.in" }).to(".mark", { opacity: 0, duration: 0.3 }).from(".under", { scaleX: 0, transformOrigin: "0 50%", duration: 0.5 }, "<")
    .to({}, { duration: 1.0 }).addLabel("s3").to(".page", { scale: 0.9, opacity: 0, duration: 0.45 }).from(".deck", { ...rise, y: "6em" }, "<0.1").to(".front", { scaleX: 0, duration: 0.25, ease: "power2.in" }, "+=1").from(".back", { scaleX: 0, duration: 0.3, ease: "power2.out" }).to({}, { duration: 1.4 });
};

/* ---------- Marfa3: what exists today, and what comes next ---------- */
const spines = [[2.6, 11], [2, 9], [3.2, 12.5], [2.2, 10], [2.8, 11.6], [1.8, 8.4], [3, 10.6]];
function Marfa() {
  return (
    <>
      <div className="form abs card inset-x-[4em] top-[3em] grid gap-[0.9em] p-[1.8em]">
        <b className="text-[1.6em] font-medium">Create your account</b>
        {["w-[45%]", "w-[70%]", "w-[55%]"].map((w) => <div key={w} className="field h-[2.8em] rounded-[0.5em] border border-[#1a232933] p-[1.1em]"><i className={`typed abs left-[1em] top-1/2 h-[0.5em] rounded-full bg-[#1a232966] ${w}`} /></div>)}
        <span className="btn rounded-[0.5em] bg-red py-[0.8em] text-center text-blush">Sign up</span>
      </div>
      <div className="db abs card inset-x-[2em] top-[5em] overflow-hidden">
        {["user", "session", "account"].map((t) => <div key={t} className="tr grid grid-cols-[7em_1fr] items-center border-b border-[#1a23291a] px-[1.4em] py-[1.1em] last:border-0"><b className="font-medium">{t}</b><span className="bar" /></div>)}
      </div>
      <div className="shelf abs inset-x-0 bottom-[3em] h-[14em]">
        <div className="abs inset-x-0 bottom-0 flex items-end justify-center gap-[0.35em]">
          {spines.map(([w, h]) => <i key={w} className="book block rounded-t-[0.3em] border-[0.14em] border-b-0 border-dashed border-blush" style={{ width: `${w}em`, height: `${h}em` }} />)}
        </div>
        <i className="plank abs inset-x-[1em] -bottom-[0.3em] h-[0.3em] rounded-full bg-blush" />
      </div>
    </>
  );
}
const marfa: Build = (tl) => {
  tl.addLabel("s0").from(".form", rise).from(".typed", { scaleX: 0, transformOrigin: "0 50%", duration: 0.45, stagger: 0.35 }).to(".btn", { scale: 0.94, duration: 0.12, yoyo: true, repeat: 1 }).to(".form", { opacity: 0, scale: 0.85, y: "3em", duration: 0.45 }, "+=0.3")
    .addLabel("s1").from(".db", rise).from(".tr", { opacity: 0, x: "-1.5em", duration: 0.4, stagger: 0.25 }).to(".db", { opacity: 0, y: "-3em", duration: 0.45 }, "+=1.2")
    .addLabel("s2").from(".plank", { scaleX: 0, duration: 0.6, ease: "expo.out" }).from(".book", { y: "-16em", opacity: 0, rotation: 8, duration: 0.8, ease: "bounce.out", stagger: 0.12 }).to({}, { duration: 1 });
};

/* ---------- Lumina: write, publish, react, protected ---------- */
const Heart = () => <svg viewBox="0 0 24 24" className="heart inline-block size-[1.5em]" fill="#c2412e" aria-hidden="true"><path d="M12 21S3 14.6 3 8.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 9 1.6C21 14.6 12 21 12 21z" /></svg>;
function Lumina() {
  return (
    <>
      <div className="post abs card inset-x-[2em] top-0 overflow-hidden">
        <div className="pic h-[6.5em] bg-[url(/work/lumina-post.webp)] bg-cover bg-center" />
        <div className="p-[1.4em] font-serif">
          <b className="ttl block text-[1.7em] leading-[1.1] font-medium">{"The Alchemy of Algerian Gastronomy".split(" ").map((w, i) => <span key={i}><span className="tw inline-block">{w}</span> </span>)}</b>
          <div className="mt-[1em] grid gap-[0.7em]"><div className="bar" /><div className="bar w-[70%]" /></div>
          <div className="meta mt-[1.1em] flex items-center justify-between font-sans"><span className="rounded-full bg-[#c5d6a0] px-[0.9em] py-[0.25em] text-[#1d290f]">Published</span><Heart /></div>
        </div>
      </div>
      <div className="c1 abs left-0 top-[17.4em] w-[17em] rounded-[0.8em] rounded-bl-[0.2em] bg-[#1d290f] px-[1.1em] py-[0.8em] text-[#eaf2d8]">Now I want couscous.</div>
      <div className="c2 abs right-0 top-[21em] w-[16em] rounded-[0.8em] rounded-br-[0.2em] bg-white px-[1.1em] py-[0.8em] text-[#1d290f]"><span className="ctext">My grandmother’s recipe!</span><i className="ring abs -inset-[0.3em] rounded-[1em] border-[0.16em] border-[#c2412e]" /></div>
      <div className="deny abs right-0 top-[17.3em] rounded-full bg-[#c2412e] px-[1.1em] py-[0.5em] text-white">Someone else tries to edit: refused</div>
    </>
  );
}
const lumina: Build = (tl) => {
  tl.addLabel("s0").from(".post", { ...rise, y: "4em" }).from(".tw", { opacity: 0, y: "0.4em", duration: 0.25, stagger: 0.16 }).from(".post .bar", { scaleX: 0, transformOrigin: "0 50%", duration: 0.5, stagger: 0.2 })
    .to({}, { duration: 0.9 }).addLabel("s1").from(".pic", { clipPath: "inset(0 100% 0 0)", duration: 0.8, ease: "expo.inOut" }).from(".meta > span", pop)
    .to({}, { duration: 0.9 }).addLabel("s2").from(".heart", { scale: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" }).from(".c1", { ...pop, transformOrigin: "0 100%" }).from(".c2", { ...pop, transformOrigin: "100% 100%" }, "+=0.3")
    .to({}, { duration: 0.9 }).addLabel("s3").to(".c1", { opacity: 0, x: "-2em", duration: 0.3 }).from(".ring", { opacity: 0, scale: 1.2, duration: 0.4 }).from(".deny", pop).to(".c2", { x: "0.4em", duration: 0.07, yoyo: true, repeat: 5 }, "<").to({}, { duration: 1.4 });
};

/* ---------- Luxe: browse, filter, product, bag ---------- */
const items = {
  dress: "M18 6l2 9-7 26h22l-7-26 2-9-6 4z",
  watch: "M18 14l2-9h8l2 9M18 34l2 9h8l2-9M24 13a11 11 0 1 0 0 22 11 11 0 0 0 0-22zM24 18v6l4 2",
  bag: "M9 18h30l3 23H6zM16 22v-6a8 8 0 0 1 16 0v6",
  shoe: "M6 17v16h36c0-7-7-8-13-11l-7-8c-3 5-10 6-16 3z",
  glasses: "M5 21h38M9 21a7 7 0 1 0 13 0M26 21a7 7 0 1 0 13 0",
  shirt: "M17 8l-11 7 4 9 5-3v21h18V21l5 3 4-9-11-7c-2 4-12 4-14 0z",
};
const Item = ({ d, className = "" }: { d: string; className?: string }) => <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={d} /></svg>;
function Luxe() {
  return (
    <>
      <div className="tabs abs inset-x-0 top-0 flex justify-center gap-[0.7em]">
        {["All", "Dresses", "Bags", "Watches"].map((t) => <span key={t} className="tab rounded-full border border-[#efebe455] px-[1em] py-[0.35em]">{t}{t === "Bags" && <b className="pick abs -inset-px grid place-items-center rounded-full bg-[#efebe4] font-medium text-[#1b1d21]">Bags</b>}</span>)}
      </div>
      <div className="grid-l abs inset-x-0 top-[4em] grid grid-cols-3 gap-[0.8em]">
        {Object.entries(items).map(([k, d]) => <div key={k} className={`tile grid h-[9.4em] place-items-center rounded-[0.6em] bg-[#efebe4] text-[#1b1d21] ${k === "bag" ? "keep" : "drop"}`}><Item d={d} className="size-[5.5em]" /></div>)}
      </div>
      <div className="prod abs inset-x-[4em] top-[3.6em] grid h-[19em] place-items-center rounded-[0.8em] bg-[#efebe4] pb-[3em] text-[#1b1d21]">
        <Item d={items.bag} className="big size-[11em]" />
        <div className="abs bottom-[1.4em] flex gap-[0.7em]">{["#1b1d21", "#a5532f", "#6b7a55"].map((c) => <i key={c} className="sw block size-[1.8em] rounded-full" style={{ background: c }} />)}</div>
      </div>
      <div className="cart abs card inset-x-[2em] top-[4em] p-[1.8em]">
        <b className="text-[1.6em] font-medium">Your bag</b>
        <div className="mt-[1.2em] flex items-center gap-[1.2em]"><span className="ci grid size-[6em] place-items-center rounded-[0.5em] bg-[#efebe4] text-[#a5532f]"><Item d={items.bag} className="size-[4em]" /></span><span className="flex-1">Leather bag<br /><span className="opacity-60">Tan</span></span><span className="qty rounded-full border border-[#1a232933] px-[1em] py-[0.3em]"><span className="num">2</span></span></div>
        <div className="mt-[1.4em] flex justify-between border-t border-[#1a232922] pt-[1.2em] text-[1.3em]"><span>Total</span><b className="font-medium">$<span className="sum">240.00</span></b></div>
      </div>
    </>
  );
}
const luxe: Build = (tl, q) => {
  const n = { v: 1 };
  const show = () => {
    q(".num")[0].textContent = String(Math.round(n.v));
    q(".sum")[0].textContent = (n.v * 120).toFixed(2);
  };
  tl.addLabel("s0").from(".tab", { ...rise, stagger: 0.07 }).from(".tile", { ...pop, stagger: 0.09 }, "-=0.3")
    .to({}, { duration: 0.9 }).addLabel("s1").from(".pick", { opacity: 0, scale: 0.7, duration: 0.3 }).to(".drop", { scale: 0.7, opacity: 0, duration: 0.4, stagger: 0.05 })
    .to({}, { duration: 0.9 }).addLabel("s2").to(".grid-l, .tabs", { opacity: 0, duration: 0.3 }).from(".prod", { scale: 0.4, x: "9em", y: "-4em", opacity: 0, duration: 0.7, ease: "expo.out" }, "<").from(".sw", { ...pop, stagger: 0.1 }).to(".sw:nth-child(2)", { scale: 1.35, duration: 0.3 }, "+=0.4").to(".big", { color: "#a5532f", duration: 0.4 }, "<")
    .to({}, { duration: 0.9 }).addLabel("s3").to(".prod", { scale: 0.25, y: "2em", opacity: 0, duration: 0.5, ease: "power2.in" }).from(".cart", rise).from(".ci", pop).fromTo(n, { v: 1 }, { v: 2, duration: 0.8, ease: "steps(1)", onUpdate: show, onStart: show }).to(".qty", { scale: 1.15, duration: 0.15, yoyo: true, repeat: 1 }).to({}, { duration: 1.4 });
};

const scenes: Record<string, [() => React.ReactNode, Build]> = {
  "cafeteria-ai": [Cafeteria, cafeteria],
  "pdf-vocabulary-reader": [Reader, reader],
  marfa3: [Marfa, marfa],
  lumina: [Lumina, lumina],
  luxe: [Luxe, luxe],
};

// The walkthrough of one app. The captions follow the animation and also work as buttons to jump to a step.
// With reduced motion nothing plays by itself; each caption shows the finished picture of its step.
export default function Scene({ slug, steps, children }: { slug: string; steps: string[]; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [Art, build] = scenes[slug];
  const last = steps.length - 1;

  const endOf = (tl: gsap.core.Timeline, i: number) => {
    const next = i < last ? tl.labels[`s${i + 1}`] : tl.duration();
    return next - (i < last ? 0.55 : 0);
  };

  useGSAP(
    () => {
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const tl = gsap.timeline({
        paused: true,
        delay: 0.3,
        onUpdate: () => {
          const i = Number(tl.currentLabel()?.slice(1) ?? 0);
          setStep(i);
          const from = tl.labels[`s${i}`];
          const to = i < last ? tl.labels[`s${i + 1}`] : tl.duration();
          root.current?.style.setProperty("--p", String((tl.time() - from) / (to - from)));
        },
        onComplete: () => setPlaying(false),
      });
      build(tl, gsap.utils.selector(root));
      timeline.current = tl;
      if (still) {
        tl.time(endOf(tl, 0));
        setPlaying(false);
      } else {
        // wait until the opening animation has uncovered the page
        const wait = () => (document.querySelector(".flight") ? requestAnimationFrame(wait) : tl.play());
        wait();
      }
    },
    { scope: root },
  );

  function go(i: number) {
    const tl = timeline.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return void tl.time(endOf(tl, i));
    tl.play(`s${i}`);
    setPlaying(true);
  }
  function toggle() {
    const tl = timeline.current!;
    if (playing) tl.pause();
    else if (tl.progress() === 1) tl.restart();
    else tl.play();
    setPlaying(!playing);
  }

  return (
    <div ref={root} className="case-hero">
      <div>{children}</div>
      <div className="stage-box self-center lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <div className="stage" role="img" aria-label={steps.join(". ")}><Art /></div>
      </div>
      <div>
        <ol className="max-w-[30rem]">
          {steps.map((s, i) => (
            <li key={s}>
              <button type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined} className={`relative block w-full cursor-pointer py-2.5 text-left transition-opacity duration-300 hover:opacity-100 ${i === step ? "" : "opacity-65"}`}>
                {s}
                <span className="absolute inset-x-0 bottom-0 h-px bg-current opacity-30" />
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-current" style={{ transform: i === step ? "scaleX(var(--p, 0))" : "scaleX(0)" }} />
              </button>
            </li>
          ))}
        </ol>
        <button type="button" onClick={toggle} className="mt-4 min-h-11 cursor-pointer font-sans text-base font-medium underline underline-offset-4">{playing ? "Pause" : step === last ? "Watch again" : "Play"}</button>
      </div>
    </div>
  );
}
