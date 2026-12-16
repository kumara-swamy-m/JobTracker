import StatusBadge from './StatusBadge';

const formatDate = (dateValue) => {
  if (!dateValue) return '—';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '—';

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
};

export default function ApplicationList({
  applications,
  hasFilters,
  onEdit,
  onDelete,
  onAddClick,
  onClearFilters,
}) {
  if (!applications.length) {
    return (
      <div className="empty-state">
        <h2>{hasFilters ? 'No matching applications' : 'No job applications yet'}</h2>
        <p>
          {hasFilters
            ? 'Try adjusting your search query or stage filter to see more results.'
            : 'Start tracking your job search by adding your first application.'}
        </p>
        {hasFilters ? (
          <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
            Clear Filters
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={onAddClick}>
            + Add Your First Application
          </button>
        )}
      </div>
    );
  }

  return (
    <section className="applications-section" aria-label="Job applications list">
      {/* Desktop Table View */}
      <div className="table-wrapper">
        <table className="applications-table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Role</th>
              <th>Stage</th>
              <th>Applied Date</th>
              <th>Location</th>
              <th>Notes</th>
              <th className="actions-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app._id}>
                <td>
                  <div className="company-cell">
                    <span className="company-name">{app.company}</span>
                    {app.jobLink && (
                      <a
                        href={app.jobLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="job-link"
                      >
                        View posting &nearr;
                      </a>
                    )}
                  </div>
                </td>
                <td className="role-cell">{app.role}</td>
                <td>
                  <StatusBadge status={app.status} />
                </td>
                <td className="date-cell">{formatDate(app.appliedDate)}</td>
                <td className="location-cell">{app.location || '—'}</td>
                <td className="notes-cell" title={app.notes || ''}>
                  {app.notes ? <span className="notes-preview">{app.notes}</span> : '—'}
                </td>
                <td className="actions-cell">
                  <div className="row-actions">
                    <button
                      type="button"
                      className="btn btn-sm btn-secondary"
                      onClick={() => onEdit(app)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger-outline"
                      onClick={() => onDelete(app)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="cards-list">
        {applications.map((app) => (
          <article key={app._id} className="app-card">
            <div className="app-card-header">
              <div>
                <h3 className="app-card-company">{app.company}</h3>
                <p className="app-card-role">{app.role}</p>
              </div>
              <StatusBadge status={app.status} />
            </div>

            <div className="app-card-meta">
              <span>Applied: {formatDate(app.appliedDate)}</span>
              {app.location && <span>Location: {app.location}</span>}
            </div>

            {app.notes && <p className="app-card-notes">{app.notes}</p>}

            <div className="app-card-footer">
              <div>
                {app.jobLink && (
                  <a
                    href={app.jobLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="job-link"
                  >
                    Job Posting &nearr;
                  </a>
                )}
              </div>
              <div className="row-actions">
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => onEdit(app)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-danger-outline"
                  onClick={() => onDelete(app)}
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
