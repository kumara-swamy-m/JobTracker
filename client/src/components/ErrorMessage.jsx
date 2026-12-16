export default function ErrorMessage({ message, onRetry, onDismiss }) {
  if (!message) return null;

  return (
    <div className="error-banner" role="alert">
      <div className="error-banner-content">
        <strong className="error-banner-title">Something went wrong:</strong>
        <span>{message}</span>
      </div>
      <div className="error-banner-actions">
        {onRetry && (
          <button type="button" className="btn btn-sm btn-secondary" onClick={onRetry}>
            Retry
          </button>
        )}
        {onDismiss && (
          <button
            type="button"
            className="btn-icon"
            onClick={onDismiss}
            aria-label="Dismiss error"
          >
            &times;
          </button>
        )}
      </div>
    </div>
  );
}
