// ============================================================
// components/StatCard.jsx  –  Reusable KPI metric card
// ============================================================

export default function StatCard({ title, value, icon, tone = 'primary', subtitle }) {
  return (
    <div className={`stat-card stat-card--${tone}`}>
      <div className="stat-card__header">
        <span className="stat-card__title">{title}</span>
        <div className={`stat-card__icon stat-card__icon--${tone}`}>
          {icon}
        </div>
      </div>
      <div className="stat-card__value">{value}</div>
      {subtitle && <div className="stat-card__subtitle">{subtitle}</div>}
    </div>
  );
}

