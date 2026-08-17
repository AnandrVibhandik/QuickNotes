function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function NoteCard({ note, onEdit, onDelete, onTogglePin }) {
  return (
    <div className="note-card">
      {note.pinned && <span className="pin-dot" title="Pinned" />}
      <div className="note-card-top">
        <h3 className="note-title">{note.title}</h3>
      </div>
      <p className="note-content">{note.content}</p>
      <div className="note-footer">
        <div className="note-meta">
          <span className="note-tag">{note.tag}</span>
          <span className="note-date mono">{formatDate(note.updatedAt)}</span>
        </div>
        <div className="note-actions">
          <button
            className={`icon-btn pin ${note.pinned ? 'active' : ''}`}
            onClick={() => onTogglePin(note)}
            title={note.pinned ? 'Unpin' : 'Pin'}
            aria-label={note.pinned ? 'Unpin note' : 'Pin note'}
          >
            ●
          </button>
          <button className="icon-btn" onClick={() => onEdit(note)} title="Edit" aria-label="Edit note">
            ✎
          </button>
          <button
            className="icon-btn danger"
            onClick={() => onDelete(note)}
            title="Delete"
            aria-label="Delete note"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
