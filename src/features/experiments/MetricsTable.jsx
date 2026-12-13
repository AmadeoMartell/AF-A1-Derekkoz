export function MetricsTable({ columns, rows, format = String, bestPerColumn = false, activeColumn, onPickColumn }) {
  const best = columns.map((_, i) => Math.max(...rows.map((r) => r.values[i])))
  return (
    <table className="table metrics">
      <thead>
        <tr>
          <th />
          {columns.map((c, i) => (
            <th key={c} className={i === activeColumn ? 'active' : undefined}>
              {onPickColumn ? <button className="link" onClick={() => onPickColumn(i)}>{c}</button> : c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.name}>
            <th>{r.name}</th>
            {r.values.map((v, i) => (
              <td key={columns[i]} className={i === activeColumn ? 'active' : undefined}>
                {bestPerColumn && v === best[i] ? <b>{format(v, r)}</b> : format(v, r)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
