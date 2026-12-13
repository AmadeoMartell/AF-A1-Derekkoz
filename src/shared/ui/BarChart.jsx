export function BarChart({ data, max = Math.max(...data.map((d) => d.value)), format = String }) {
  return (
    <div className="bar-chart">
      {data.map((d) => (
        <div key={d.label} className="bar-row">
          <span className="bar-label">{d.label}</span>
          <span className="bar-track">
            <span className="bar-fill" style={{ width: `${(d.value / max) * 100}%` }} />
          </span>
          <span className="bar-value">{format(d.value)}</span>
        </div>
      ))}
    </div>
  )
}
