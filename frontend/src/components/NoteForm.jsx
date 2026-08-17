import { useEffect, useState } from 'react';

const TAG_OPTIONS = ['general', 'work', 'personal', 'idea'];

export default function NoteForm({ initialNote, onSubmit, onClose, saving }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tag, setTag] = useState('general');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialNote) {
      setTitle(initialNote.title || '');
      setContent(initialNote.content || '');
      setTag(initialNote.tag || 'general');
    }
  }, [initialNote]);

  const validate = () => {
    const next = {};
    if (!title.trim()) next.title = 'Title is required';
    if (!content.trim()) next.content = 'Content cannot be empty';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ title: title.trim(), content: content.trim(), tag });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <h2>{initialNote ? 'Edit note' : 'New note'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give it a short, clear title"
              autoFocus
            />
            {errors.title && <div className="field-error">{errors.title}</div>}
          </div>

          <div className="field">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your note…"
            />
            {errors.content && <div className="field-error">{errors.content}</div>}
          </div>

          <div className="field">
            <label htmlFor="tag">Category</label>
            <select id="tag" value={tag} onChange={(e) => setTag(e.target.value)}>
              {TAG_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving…' : initialNote ? 'Save changes' : 'Create note'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
