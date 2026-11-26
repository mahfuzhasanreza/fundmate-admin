export default function Loader({ label = "Loading data..." }) {
  return (
    <div className="flex items-center gap-3 text-sm text-ink-600">
      <span className="w-3 h-3 rounded-full bg-accent-500 animate-pulse" />
      {label}
    </div>
  );
}
