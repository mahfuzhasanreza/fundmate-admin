export default function Table({ columns, data, renderRow }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-ink-600">
            {columns.map((col) => (
              <th key={col} className="py-3 px-4 font-semibold">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-sand-200">
          {data.map((item) => renderRow(item))}
        </tbody>
      </table>
    </div>
  );
}
