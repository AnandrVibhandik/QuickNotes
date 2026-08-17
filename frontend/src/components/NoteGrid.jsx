import NoteCard from './NoteCard.jsx';
import EmptyState from './EmptyState.jsx';

export default function NoteGrid({ notes, loading, hasQuery, onEdit, onDelete, onTogglePin }) {
  if (loading) {
    return (
      <div className="state-panel">
        <div className="state-icon">⏳</div>
        <h3>Loading notes…</h3>
      </div>
    );
  }

  if (notes.length === 0) {
    return <EmptyState hasQuery={hasQuery} />;
  }

  return (
    <div className="note-grid">
      {notes.map((note) => (
        <NoteCard
          key={note._id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
          onTogglePin={onTogglePin}
        />
      ))}
    </div>
  );
}
