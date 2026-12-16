const STATUS_LABELS = {
  Applied: 'Applied',
  Interview: 'Interview',
  Offer: 'Offer',
  Rejected: 'Rejected',
};

export default function StatusBadge({ status }) {
  const safeStatus = STATUS_LABELS[status] ? status : 'Applied';
  return (
    <span className={`status-badge status-${safeStatus.toLowerCase()}`}>
      {STATUS_LABELS[safeStatus]}
    </span>
  );
}
