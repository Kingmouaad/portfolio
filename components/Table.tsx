export default function Table({ rows, className = "" }: { rows: string[][]; className?: string }) {
  return (
    <dl className={`border-b border-line ${className}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-x-gutter border-t border-line py-4 md:grid-cols-[4fr_8fr]">
          <dt className="font-medium">{k}</dt>
          <dd className="text-soft">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
