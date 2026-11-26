export default function Card({ title, value, subtitle, accent }) {
  const displayValue = value ?? "—";
  return (
    <div className="card p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-ink-600">{title}</p>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${accent}`}>{subtitle}</span>
      </div>
      <p className="text-3xl font-display">{displayValue}</p>
    </div>
  );
}
