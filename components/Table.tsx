export default function Table({ rows, className = "" }: { rows: [string, React.ReactNode][]; className?: string }) {
  return (
    <dl className={`border-b border-ink/25 ${className}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-x-gutter border-t border-ink/25 py-4 md:grid-cols-[4fr_8fr]">
          <dt >{k}</dt>
          <dd className="text-soft">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
