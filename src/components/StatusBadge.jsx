const styles = {
  pending: "bg-amber-100 text-amber-700",
  approved: "bg-emerald-100 text-emerald-700",
  active: "bg-blue-100 text-blue-700",
  rejected: "bg-rose-100 text-rose-700",
  paid: "bg-emerald-100 text-emerald-700",
  overdue: "bg-rose-100 text-rose-700",
  draft: "bg-slate-100 text-slate-600",
  completed: "bg-emerald-100 text-emerald-700"
};

export default function StatusBadge({ status }) {
  const key = status?.toLowerCase() || "draft";
  const style = styles[key] || "bg-slate-100 text-slate-600";
  const label =
    status && typeof status === "string"
      ? status.replace(/\b\w/g, (char) => char.toUpperCase())
      : "Draft";

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${style}`}>
      {label}
    </span>
  );
}
