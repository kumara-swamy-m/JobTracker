const STATUS_OPTIONS = [
  { label: 'All Stages', value: '' },
  { label: 'Applied', value: 'Applied' },
  { label: 'Interview', value: 'Interview' },
  { label: 'Offer', value: 'Offer' },
  { label: 'Rejected', value: 'Rejected' },
];

const SORT_OPTIONS = [
  { label: 'Newest Applied', value: '-appliedDate' },
  { label: 'Oldest Applied', value: 'appliedDate' },
  { label: 'Company (A–Z)', value: 'company' },
  { label: 'Company (Z–A)', value: '-company' },
  { label: 'Recently Updated', value: '-updatedAt' },
];

export default function FilterBar({
  status,
  search,
  sort,
  onStatusChange,
  onSearchChange,
  onSortChange,
  onClearFilters,
  resultCount,
}) {
  const hasActiveFilters = Boolean(status || search.trim() || sort !== '-appliedDate');

  return (
    <section className="filter-bar" aria-label="Filter and search applications">
      <div className="filter-tabs" role="tablist" aria-label="Filter by stage">
        {STATUS_OPTIONS.map((option) => {
          const isSelected = status === option.value;
          return (
            <button
              key={option.label}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`filter-tab ${isSelected ? 'filter-tab-active' : ''}`}
              onClick={() => onStatusChange(option.value)}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="filter-controls">
        <div className="search-input-wrap">
          <label htmlFor="search-applications" className="sr-only">
            Search by company or role
          </label>
          <input
            id="search-applications"
            type="search"
            className="input search-input"
            placeholder="Search company or role..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="sort-select-wrap">
          <label htmlFor="sort-applications" className="sr-only">
            Sort applications
          </label>
          <select
            id="sort-applications"
            className="input sort-select"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onClearFilters}
          >
            Reset
          </button>
        )}

        <span className="result-count" aria-live="polite">
          {resultCount} {resultCount === 1 ? 'application' : 'applications'}
        </span>
      </div>
    </section>
  );
}
