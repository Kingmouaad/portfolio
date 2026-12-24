import { me } from "@/content";

// The skills in the order data moves through a product, with points travelling along the line.
export default function Skills() {
  return (
    <div className="relative">
      <div className="flow" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ animationDelay: `${i * -1.4}s` }} />)}</div>
      <dl className="grid gap-x-8 gap-y-8 pl-8 lg:grid-cols-5 lg:pt-10 lg:pl-0">
        {me.skills.map(([k, v]) => (
          <div key={k}>
            <dt className="text-[1.5rem] leading-tight tracking-[-0.02em]">{k}</dt>
            <dd className="mt-2 font-sans text-base text-soft">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
