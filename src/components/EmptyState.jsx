export default function EmptyState({ title, description, action }) {
  return (
    <div className="card p-8 text-center flex flex-col items-center gap-3">
      <div className="w-12 h-12 rounded-full bg-accent-500/10 flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-accent-600" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 8v4m0 4h.01" />
          <circle cx="12" cy="12" r="9" />
        </svg>
      </div>
      <p className="text-lg font-semibold">{title}</p>
      <p className="text-sm text-ink-600 max-w-md">{description}</p>
      {action}
    </div>
  );
}
