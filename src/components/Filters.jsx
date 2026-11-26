export default function Filters({ status, onStatusChange, userEmail, onEmailChange, statuses }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end gap-4">
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-ink-600">Status</label>
        <select
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
          className="bg-white border border-sand-200 rounded-xl px-4 py-2 text-sm"
        >
          <option value="">All</option>
          {statuses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-ink-600">User Email</label>
        <input
          value={userEmail}
          onChange={(event) => onEmailChange(event.target.value)}
          placeholder="someone@fundmate.com"
          className="bg-white border border-sand-200 rounded-xl px-4 py-2 text-sm"
        />
      </div>
    </div>
  );
}
