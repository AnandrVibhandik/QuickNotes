export default function EmptyState({ hasQuery }) {
  return (
    <div className="state-panel">
      <div className="state-icon">{hasQuery ? '🔍' : '🗒️'}</div>
      <h3>{hasQuery ? 'No matching notes' : 'No notes yet'}</h3>
      <p>
        {hasQuery
          ? 'Try a different search term or clear the filter.'
          : 'Click "New note" to write your first one.'}
      </p>
    </div>
  );
}
