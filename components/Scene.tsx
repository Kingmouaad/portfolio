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
          {spines.map(([w, h]) => <i key={w} className="book block rounded-t-[0.3em] bg-blush" style={{ width: `${w}em`, height: `${h}em` }} />)}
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

const heart = "M12 21S3 14.6 3 8.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 9 1.6C21 14.6 12 21 12 21z";

/* ---------- Lumina: write, publish, react, protected ---------- */
const Sun = () => <svg viewBox="0 0 24 24" className="heart inline-block size-[1.7em]" fill="#ffb700" stroke="#11110f" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5" /><path d="M12 1.8v2.7M12 19.5v2.7M1.8 12h2.7M19.5 12h2.7M4.8 4.8l1.9 1.9M17.3 17.3l1.9 1.9M4.8 19.2l1.9-1.9M17.3 6.7l1.9-1.9" /></svg>;
function Lumina() {
  return (
    <>
      <div className="post abs card inset-x-[2em] top-0 overflow-hidden">
        <div className="pic h-[6.5em] bg-[url(/work/lumina-post.webp)] bg-cover bg-center" />
        <div className="p-[1.4em] font-serif">
          <b className="ttl block text-[1.7em] leading-[1.1] font-medium">{"The Alchemy of Algerian Gastronomy".split(" ").map((w, i) => <span key={i}><span className="tw inline-block">{w}</span> </span>)}</b>
          <div className="mt-[1em] grid gap-[0.7em]"><div className="bar" /><div className="bar w-[70%]" /></div>
          <div className="meta mt-[1.1em] flex items-center justify-between font-sans"><span className="rounded-full bg-[#ffb700] px-[0.9em] py-[0.25em] text-[#11110f]">Published</span><Sun /></div>
        </div>
      </div>
      <div className="c1 abs left-0 top-[17.4em] w-[17em] rounded-[0.8em] rounded-bl-[0.2em] bg-[#11110f] px-[1.1em] py-[0.8em] text-[#ffffff]">Now I want couscous.</div>
      <div className="c2 abs right-0 top-[21em] w-[16em] rounded-[0.8em] rounded-br-[0.2em] bg-white px-[1.1em] py-[0.8em] text-[#11110f]"><span className="ctext">My grandmother’s recipe!</span><i className="ring abs -inset-[0.3em] rounded-[1em] border-[0.16em] border-[#c2412e]" /></div>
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

/* ---------- Majlis: write, publish, like at once, roll back ---------- */
const Face = ({ c }: { c: string }) => <i className="block size-[2.6em] shrink-0 rounded-full" style={{ background: c }} />;
const feed = [["linear-gradient(135deg, #2f6f6a, #9fd0bf)", "w-[92%]", "w-[64%]"], ["linear-gradient(135deg, #4b3f8f, #c3b3f2)", "w-[80%]", "w-[88%]"]];
function Majlis() {
  return (
    <>
      <div className="comp abs inset-x-[1em] top-[3.5em] bg-white p-[1.8em] text-[#201e1d]">
        <div className="flex gap-[1em]">
          <Face c="linear-gradient(135deg, #ec3013, #f9b28d)" />
          <p className="min-h-[6.6em] flex-1 text-[1.45em] leading-[1.35]">{"Tea on the roof after sunset. Bring a book, or just yourself. #algiers".split(" ").map((w, i) => <span key={i}><span className={`mw inline-block ${w[0] === "#" ? "text-[#c9270d]" : ""}`}>{w}</span> </span>)}</p>
        </div>
        <div className="mt-[1.2em] flex items-center justify-end gap-[1.2em] border-t border-[#201e1d33] pt-[1.2em]">
          <svg viewBox="0 0 24 24" className="size-[2.4em] -rotate-90" fill="none" strokeWidth="3" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="#201e1d22" /><circle className="count" cx="12" cy="12" r="9" stroke="#ec3013" pathLength="1" strokeDasharray=".14 1" /></svg>
          <span className="send bg-[#201e1d] px-[1.4em] py-[0.6em] font-bold text-white">Post</span>
        </div>
      </div>
      {feed.map(([c, a, b], i) => (
        <div key={c} className="old abs inset-x-0 flex h-[7.6em] gap-[1em] bg-white p-[1.4em]" style={{ top: `${(i + 1) * 8.4}em` }}>
          <Face c={c} /><div className="grid flex-1 content-start gap-[0.8em] pt-[0.5em]"><div className="bar w-[30%]" /><div className={`bar ${a}`} /><div className={`bar ${b}`} /></div>
        </div>
      ))}
      <div className="mine abs inset-x-0 top-0 bg-white px-[1.4em] py-[1.1em] text-[#201e1d]">
        <div className="flex gap-[1em]"><Face c="linear-gradient(135deg, #ec3013, #f9b28d)" /><p className="flex-1 text-[1.1em]">Tea on the roof after sunset. Bring a book, or just yourself. <span className="text-[#c9270d]">#algiers</span></p></div>
        <div className="mt-[0.7em] flex items-center gap-[0.5em] pl-[3.6em]">
          <span className="grid size-[1.7em]">
            <svg viewBox="0 0 24 24" className="abs inset-0 size-full" fill="none" stroke="#201e1d" strokeWidth="2" aria-hidden="true"><path d={heart} /></svg>
            <svg viewBox="0 0 24 24" className="liked abs inset-0 size-full" fill="#ec3013" aria-hidden="true"><path d={heart} /></svg>
          </span>
          <span className="w-[2em]"><span className="n0">11</span><b className="n1 abs left-0 font-bold text-[#c9270d]">12</b></span>
        </div>
      </div>
      <div className="wire abs left-1/2 top-[9em] h-[7em] w-px border-l-[0.16em] border-dashed border-[#1f0d0866]"><i className="ball abs -left-[0.63em] -top-[0.5em] size-[1.1em] rounded-full bg-[#1f0d08]" /></div>
      <div className="srv abs inset-x-[7em] top-[16em] bg-[#1f0d08] p-[1.2em] text-center text-[#ffe3da]"><b className="block text-[1.2em] font-bold">Server</b><span className="wait">Is this post still there?</span><span className="no abs inset-x-0 bottom-[1.2em]">No, it was just deleted</span></div>
      <div className="toast abs inset-x-[3em] bottom-0 bg-white p-[0.8em] text-center text-[#201e1d]">That post is no longer here</div>
    </>
  );
}
const majlis: Build = (tl) => {
  tl.addLabel("s0").from(".comp", { ...rise, y: "4em" }).from(".mw", { opacity: 0, y: "0.4em", duration: 0.2, stagger: 0.09 }).from(".count", { strokeDasharray: "0 1", duration: 1.2, ease: "none" }, "<").to(".send", { scale: 0.92, duration: 0.12, yoyo: true, repeat: 1 }, "+=0.5")
    .to({}, { duration: 0.5 }).addLabel("s1").to(".comp", { opacity: 0, y: "-3em", scale: 0.9, duration: 0.4 }).from(".old", { opacity: 0, duration: 0.4 }, "<0.2").from(".old", { y: "-8.4em", duration: 0.6, ease: "back.out(1.3)", stagger: { each: 0.07, from: "end" } }, "+=0.5").from(".mine", { opacity: 0, y: "-6em", duration: 0.6, ease: "back.out(1.3)" }, "<0.1")
    .to({}, { duration: 1 }).addLabel("s2").to(".old", { opacity: 0, y: "3em", duration: 0.4 }).from(".wire, .srv", { opacity: 0, duration: 0.4 }).from(".liked", { scale: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" }, "+=0.3").to(".n0", { opacity: 0, duration: 0.01 }, "<").from(".n1", { opacity: 0, y: "0.8em", duration: 0.25 }, "<").to(".ball", { top: "6.4em", duration: 1.1, ease: "power1.inOut" }, "+=0.1")
    .to({}, { duration: 0.9 }).addLabel("s3").to(".wait", { opacity: 0, duration: 0.2 }).from(".no", { opacity: 0, duration: 0.3 }).to(".srv", { x: "0.4em", duration: 0.07, yoyo: true, repeat: 5 }, "<").to(".ball", { top: "-0.5em", duration: 0.7, ease: "power1.in" }, "+=0.4").to(".liked", { scale: 0, duration: 0.3, ease: "back.in(2)" }).to(".n1", { opacity: 0, y: "-0.8em", duration: 0.25 }, "<").to(".n0", { opacity: 1, duration: 0.2 }).from(".toast", { ...rise, y: "3em" }, "<").to({}, { duration: 1.6 });
};

/* ---------- Fatoora: write, add up, issue, declare ---------- */
const lines = [["Site web", 85000], ["Hébergement", 12000]] as const;
const dinars = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2 });
function Fatoora() {
  return (
    <>
      <div className="form abs left-0 top-[2.5em] grid w-[12.4em] gap-[0.8em] rounded-[0.9em] bg-[#0a1511] p-[1.2em] text-[#eef3ee]">
        <b className="text-[1.2em] font-medium">New invoice</b>
        {lines.map(([name, price]) => (
          <div key={name} className="grid gap-[0.4em] rounded-[0.5em] border border-[#ffffff22] p-[0.7em]"><span className="ink-in">{name}</span><span className="ink-in text-[#8fe0bb]">{dinars(price)}</span></div>
        ))}
        <span className="issue rounded-[0.5em] bg-[#35b182] py-[0.7em] text-center text-[#06281c]">Issue invoice</span>
      </div>
      <div className="doc abs card right-0 top-0 h-[24em] w-[16.4em] rounded-[0.5em] p-[1.5em]">
        <div className="flex items-start justify-between"><div className="grid w-[5em] gap-[0.5em]"><div className="bar" /><div className="bar w-[70%]" /></div><div className="text-right"><b className="block text-[1.35em] leading-none font-bold tracking-[0.05em]">FACTURE</b><span className="draft">Brouillon</span><span className="num abs bottom-0 right-0 font-bold whitespace-nowrap text-[#13774f]">FAC-2026-014</span></div></div>
        <div className="mt-[1.4em] border-t-[0.15em] border-current">
          {lines.map(([name, price]) => <div key={name} className="ln flex justify-between border-b border-[#1a232922] py-[0.8em]"><span>{name}</span><span>{dinars(price)}</span></div>)}
        </div>
        <div className="mt-[1em] ml-auto grid w-[11.4em] gap-[0.5em]">
          <div className="tot flex justify-between opacity-75"><span>Sous-total</span><span>{dinars(97000)}</span></div>
          <div className="tot flex justify-between opacity-75"><span>Timbre 1%</span><span>{dinars(970)}</span></div>
          <div className="tot flex justify-between border-t-[0.15em] border-current pt-[0.5em] font-bold"><span>Total</span><span className="whitespace-nowrap"><span className="sum">{dinars(97970)}</span> DA</span></div>
        </div>
        <svg viewBox="0 0 48 48" className="lock abs bottom-[0.6em] left-[1.4em] size-[3.2em] -rotate-12" fill="none" stroke="#d63c1f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="21" /><path d="M16 23h16v11H16zM19 23v-4a5 5 0 0 1 10 0v4" /></svg>
      </div>
      <div className="decl abs card inset-x-[2.5em] top-[5em] p-[2em] text-center">
        <span className="opacity-65">To declare this month</span>
        <b className="mt-[0.2em] block text-[2.6em] leading-[1.2] font-medium whitespace-nowrap">{dinars(97970)} DA</b>
        <div className="mt-[1.4em] grid grid-cols-10 gap-[0.35em]">{Array.from({ length: 20 }, (_, i) => <i key={i} className={`day block h-[1.5em] rounded-[0.3em] ${i === 19 ? "bg-[#ff5a3c]" : "bg-[#1a232918]"}`} />)}</div>
        <span className="copy mt-[1.6em] inline-block rounded-full bg-[#13774f] px-[1.6em] py-[0.6em] text-white">Copy the amount</span>
      </div>
    </>
  );
}
const fatoora: Build = (tl, q) => {
  const n = { v: 97970 };
  const show = () => void (q(".sum")[0].textContent = dinars(Math.round(n.v)));
  tl.addLabel("s0").from(".form", { ...rise, x: "-2em" }).from(".doc", { ...rise, y: "5em", rotation: 3 }, "<0.15");
  [0, 1].forEach((i) => tl.from(q(".ink-in").slice(i * 2, i * 2 + 2), { clipPath: "inset(0 100% 0 0)", duration: 0.4, ease: "none", stagger: 0.35 }, "+=0.2").from(q(".ln")[i], { opacity: 0, x: "-7em", duration: 0.5, ease: "power3.out" }));
  tl.to({}, { duration: 0.9 }).addLabel("s1").from(".tot", { ...rise, stagger: 0.25 }).fromTo(n, { v: 0 }, { v: 97970, duration: 1.2, ease: "power2.out", onUpdate: show }, "-=0.5")
    .to({}, { duration: 0.9 }).addLabel("s2").to(".issue", { scale: 0.92, duration: 0.12, yoyo: true, repeat: 1 }).to(".draft", { opacity: 0, duration: 0.2 }).from(".num", { opacity: 0, y: "0.8em", duration: 0.4 }).from(".lock", { scale: 2.6, opacity: 0, duration: 0.45, ease: "power4.in" }).to(".doc", { y: "0.3em", duration: 0.08, yoyo: true, repeat: 1 }).to(".form", { opacity: 0.35, duration: 0.3 }, "<")
    .to({}, { duration: 1.1 }).addLabel("s3").to(".form", { opacity: 0, x: "-3em", duration: 0.3 }).to(".doc", { scale: 0.2, x: "-5.8em", y: "-1em", opacity: 0, duration: 0.6, ease: "power2.in" }, "<").from(".decl", pop).from(".day", { ...pop, stagger: 0.03 }).from(".copy", rise).to({}, { duration: 1.4 });
};

/* ---------- Cadence: rows, a period and the one before, retention, roles ---------- */
const events = [["Visit", "/pricing"], ["Sign up", "Free plan"], ["Payment", "Pro plan"], ["Visit", "/docs"], ["Cancelled", "Pro plan"]];
const weeks = [[100, 72, 61, 54, 50], [100, 68, 57, 49], [100, 75, 66], [100, 70], [100]];
function Cadence() {
  return (
    <>
      <div className="log abs card inset-x-[2em] top-[1.5em] overflow-hidden">
        {events.map(([a, b], i) => <div key={i} className="ev grid grid-cols-[1em_7em_1fr_4em] items-center gap-[0.9em] border-b border-[#1a23291a] px-[1.4em] py-[1.15em] last:border-0"><i className={`block size-[0.8em] rounded-full ${a === "Cancelled" ? "bg-[#cf3339]" : a === "Payment" ? "bg-[#0e7f40]" : "bg-[#7c5cff]"}`} /><b className="font-medium">{a}</b><span className="opacity-65">{b}</span><span className="bar" /></div>)}
      </div>
      <div className="trend abs card inset-x-0 top-[1em] p-[1.6em]">
        <div className="flex items-center justify-between"><b className="text-[1.3em] font-medium">Active users</b><span className="flex gap-[0.4em]">{["7D", "30D", "90D"].map((t) => <span key={t} className="rounded-full px-[0.9em] py-[0.3em]">{t}{t === "30D" && <b className="pick abs inset-0 grid place-items-center rounded-full bg-[#7c5cff] font-medium text-white">30D</b>}</span>)}</span></div>
        <svg viewBox="0 0 100 52" className="mt-[1.2em] block w-full overflow-visible" fill="none" aria-hidden="true">
          <path d="M0 13h100M0 26h100M0 39h100" stroke="#1a232914" strokeWidth=".4" />
          <path className="area" d="M0 40C10 36 16 38 24 31s14-1 22-8 14-3 24-9 18-2 30-9v47H0z" fill="#7c5cff" opacity=".14" />
          <path className="before" d="M0 45c12-3 18 1 28-4s18-1 28-6 22 0 44-9" stroke="#1a232988" strokeWidth=".9" strokeDasharray="2 2" />
          <path className="now" d="M0 40C10 36 16 38 24 31s14-1 22-8 14-3 24-9 18-2 30-9" stroke="#7c5cff" strokeWidth="1.5" strokeLinecap="round" pathLength="1" strokeDasharray="1" />
          <circle className="tip" cx="99" cy="5.5" r="2" fill="#7c5cff" />
        </svg>
        <div className="key mt-[0.8em] flex gap-[1.6em]"><span className="text-[#5a3fd6]">These 30 days</span><span className="opacity-65">The 30 before</span></div>
      </div>
      <div className="keep abs card inset-x-0 top-[1.5em] grid gap-[0.5em] p-[1.6em]">
        <b className="mb-[0.4em] text-[1.3em] font-medium">Came back each week</b>
        {weeks.map((w, r) => <div key={r} className="grid grid-cols-5 gap-[0.5em]">{w.map((v, c) => <span key={c} data-week={c} className={`grid h-[2.9em] place-items-center rounded-[0.5em] ${v > 60 ? "text-white" : ""}`} style={{ background: `color-mix(in oklab, #6a48f5 ${v > 60 ? Math.min(100, v + 20) : v * 0.6}%, #eeeafc)` }}>{v}%</span>)}</div>)}
      </div>
      <div className="who abs inset-x-0 top-[2em] flex justify-center gap-[0.6em]">
        {["Owner", "Admin", "Member", "Viewer"].map((r) => <span key={r} className="rounded-full border border-[#1a133855] px-[1.1em] py-[0.4em]">{r}</span>)}
        <i className="sel abs top-0 rounded-full border-[0.2em] border-[#1a1338]" />
      </div>
      <div className="person abs card inset-x-[2em] top-[7em] p-[1.8em]">
        <div className="flex items-center gap-[1.1em]"><Face c="linear-gradient(135deg, #7c5cff, #f2b8d8)" /><div className="grid flex-1 gap-[0.7em]"><div className="bar w-[50%]" /><div className="bar w-[75%]" /></div></div>
        <div className="mt-[1.6em] flex gap-[0.8em]"><span className="act flex-1 rounded-[0.5em] bg-[#5a3fd6] py-[0.7em] text-center text-white">Edit</span><span className="act flex-1 rounded-[0.5em] border border-[#1a232944] py-[0.7em] text-center">Export</span><span className="act boss flex-1 rounded-[0.5em] border border-[#1a232944] py-[0.7em] text-center">Team</span></div>
        <span className="look abs inset-x-0 bottom-[2.4em] text-center opacity-70">Look at everything, change nothing</span>
      </div>
    </>
  );
}
const cadence: Build = (tl, q) => {
  // the ring is measured on the real pills, in em, so it still fits when the stage changes size
  const pills = q(".who > span");
  const em = parseFloat(getComputedStyle(pills[0]).fontSize);
  const at = (i: number) => ({ left: `${pills[i].offsetLeft / em}em`, width: `${pills[i].offsetWidth / em}em`, height: `${pills[i].offsetHeight / em}em` });
  tl.addLabel("s0").from(".log", rise).from(".ev", { opacity: 0, y: "-2em", duration: 0.45, ease: "back.out(1.5)", stagger: 0.3 })
    .to({}, { duration: 1 }).addLabel("s1").to(".log", { opacity: 0, x: "-3em", duration: 0.4 }).from(".trend", rise).from(".pick", { opacity: 0, scale: 0.6, duration: 0.3 }).from(".now", { strokeDashoffset: 1, duration: 1.1, ease: "power2.inOut" }).from(".area", { opacity: 0, duration: 0.5 }, "-=0.3").from(".tip", { scale: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(3)" }, "<").from(".before", { clipPath: "inset(0 100% 0 0)", duration: 0.8, ease: "power2.inOut" }).from(".key span", { opacity: 0, duration: 0.3, stagger: 0.15 }, "<")
    .to({}, { duration: 1.2 }).addLabel("s2").to(".trend", { opacity: 0, x: "-3em", duration: 0.4 }).from(".keep", rise);
  [0, 1, 2, 3, 4].forEach((w) => tl.from(`[data-week="${w}"]`, { ...pop, duration: 0.4, stagger: 0.05 }, w ? "-=0.2" : undefined));
  tl.to({}, { duration: 1.2 }).addLabel("s3").to(".keep", { opacity: 0, x: "-3em", duration: 0.4 }).from(".who", rise).from(".person", rise, "<0.15").from(".look", { opacity: 0, duration: 0.01 }, "<")
    .fromTo(".sel", { ...at(0), opacity: 0 }, { opacity: 1, duration: 0.3 }).to(".sel", { ...at(2), duration: 0.5, ease: "power3.inOut" }, "+=0.6").to(".boss", { opacity: 0, scale: 0.7, duration: 0.3 }).to(".sel", { ...at(3), duration: 0.4, ease: "power3.inOut" }, "+=0.7").to(".act:not(.boss)", { opacity: 0, scale: 0.7, duration: 0.3, stagger: 0.1 }).fromTo(".look", { opacity: 0 }, { opacity: 0.7, duration: 0.3, immediateRender: false }).to({}, { duration: 1.4 });
};

const scenes: Record<string, [() => React.ReactNode, Build]> = {
  "cafeteria-ai": [Cafeteria, cafeteria],
  "pdf-vocabulary-reader": [Reader, reader],
  marfa3: [Marfa, marfa],
  majlis: [Majlis, majlis],
  fatoora: [Fatoora, fatoora],
  cadence: [Cadence, cadence],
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
