// ============================================================
// components/ChartCard.jsx  –  Card container for Chart.js charts
// ============================================================

export default function ChartCard({ title, subtitle, isSampleData = false, children }) {
  return (
    <div className="card chart-card">
      <div className="card__header">
        <div>
          <h3 className="card__title">{title}</h3>
          {subtitle && <p className="card__subtitle">{subtitle}</p>}
        </div>
        {isSampleData && (
          <span className="badge badge--warning" title="Displayed while backend stats are pending">
            Sample Data
          </span>
        )}
      </div>
      <div className="chart-card__canvas">{children}</div>
    </div>
  );
}

