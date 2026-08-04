export function LoadingState({ label = 'Loading' }) {
  return (
    <div className="status-state" role="status">
      <span className="spinner" aria-hidden="true" />
      <p>{label}…</p>
    </div>
  );
}

export function ErrorNotice({ message, onRetry }) {
  return (
    <div className="notice notice-error" role="alert">
      <div>
        <strong>Something went wrong</strong>
        <p>{message}</p>
      </div>
      {onRetry && <button className="button button-quiet" type="button" onClick={onRetry}>Try again</button>}
    </div>
  );
}

export function EmptyState({ title, message, action }) {
  return (
    <div className="empty-state">
      <span className="empty-orbit" aria-hidden="true">✦</span>
      <h2>{title}</h2>
      <p>{message}</p>
      {action}
    </div>
  );
}
