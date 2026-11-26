export default function Topbar({ title, onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 bg-sand-50/80 backdrop-blur-lg border-b border-sand-200">
      <div className="px-6 py-4 lg:px-10 flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-sand-200 bg-white/80"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h10" />
          </svg>
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-xs uppercase tracking-[0.25em] text-ink-600">Admin</p>
          <h2 className="text-2xl font-display truncate">{title}</h2>
        </div>
      </div>
    </header>
  );
}
