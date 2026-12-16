const STAT_CARDS = [
  { key: 'total', label: 'Total Applications', filterValue: '', accent: 'total' },
  { key: 'Applied', label: 'Applied', filterValue: 'Applied', accent: 'applied' },
  { key: 'Interview', label: 'Interview', filterValue: 'Interview', accent: 'interview' },
  { key: 'Offer', label: 'Offer', filterValue: 'Offer', accent: 'offer' },
  { key: 'Rejected', label: 'Rejected', filterValue: 'Rejected', accent: 'rejected' },
];

export default function Dashboard({ stats, activeStatus, onSelectStatus, loading }) {
  return (
    <section className="dashboard" aria-label="Application statistics">
      <div className="stats-grid">
        {STAT_CARDS.map((card) => {
          const isActive = activeStatus === card.filterValue;
          const count = stats?.[card.key] ?? 0;

          return (
            <button
              key={card.key}
              type="button"
              className={`stat-card stat-${card.accent} ${isActive ? 'stat-card-active' : ''}`}
              onClick={() => onSelectStatus(card.filterValue)}
              aria-pressed={isActive}
            >
              <span className="stat-label">{card.label}</span>
              <span className="stat-value">{loading ? '—' : count}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
