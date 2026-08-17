import { useEffect, useMemo, useState, useCallback } from 'react';
import Navbar from './components/Navbar.jsx';
import SearchBar from './components/SearchBar.jsx';
import NoteGrid from './components/NoteGrid.jsx';
import NoteForm from './components/NoteForm.jsx';
import { fetchNotes, createNote, updateNote, deleteNote } from './api/notes.js';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState('all');
  const [formOpen, setFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadNotes = useCallback(async (tag) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchNotes({ tag });
      setNotes(data);
    } catch (err) {
      setError(err.message || 'Failed to load notes. Is the API running?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotes(activeTag);
  }, [activeTag, loadNotes]);

  // Instant client-side filter on top of the currently loaded (tag-filtered) set
  const visibleNotes = useMemo(() => {
    if (!query.trim()) return notes;
    const q = query.trim().toLowerCase();
    return notes.filter(
      (n) => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)
    );
  }, [notes, query]);

  const openNewNoteForm = () => {
    setEditingNote(null);
    setFormOpen(true);
  };

  const openEditForm = (note) => {
    setEditingNote(note);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingNote(null);
  };

  const handleSubmit = async (payload) => {
    setSaving(true);
    setError('');
    try {
      if (editingNote) {
        const updated = await updateNote(editingNote._id, payload);
        setNotes((prev) => prev.map((n) => (n._id === updated._id ? updated : n)));
      } else {
        const created = await createNote(payload);
        setNotes((prev) => [created, ...prev]);
      }
      closeForm();
    } catch (err) {
      setError(err.message || 'Failed to save the note.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (note) => {
    if (!window.confirm(`Delete "${note.title}"? This can't be undone.`)) return;
    setError('');
    try {
      await deleteNote(note._id);
      setNotes((prev) => prev.filter((n) => n._id !== note._id));
    } catch (err) {
      setError(err.message || 'Failed to delete the note.');
    }
  };

  const handleTogglePin = async (note) => {
    setError('');
    try {
      const updated = await updateNote(note._id, { pinned: !note.pinned });
      setNotes((prev) => prev.map((n) => (n._id === updated._id ? updated : n)));
    } catch (err) {
      setError(err.message || 'Failed to update the note.');
    }
  };

  return (
    <div className="app-shell">
      <Navbar onNewNote={openNewNoteForm} />
      <SearchBar
        query={query}
        onQueryChange={setQuery}
        activeTag={activeTag}
        onTagChange={setActiveTag}
      />
      <p className="result-count mono">
        {loading ? 'loading…' : `${visibleNotes.length} note${visibleNotes.length === 1 ? '' : 's'}`}
      </p>

      {error && <div className="error-banner">{error}</div>}

      <NoteGrid
        notes={visibleNotes}
        loading={loading}
        hasQuery={query.trim().length > 0}
        onEdit={openEditForm}
        onDelete={handleDelete}
        onTogglePin={handleTogglePin}
      />

      {formOpen && (
        <NoteForm
          initialNote={editingNote}
          onSubmit={handleSubmit}
          onClose={closeForm}
          saving={saving}
        />
      )}

      <p className="footer-note">QuickNotes · MERN stack · built for placement portfolio</p>
    </div>
  );
}
