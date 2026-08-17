const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function handleResponse(res) {
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = Array.isArray(body.message)
      ? body.message.join(', ')
      : body.message || 'Something went wrong';
    throw new Error(message);
  }
  return body;
}

export async function fetchNotes({ search = '', tag = 'all' } = {}) {
  const params = new URLSearchParams();
  if (search) params.set('search', search);
  if (tag && tag !== 'all') params.set('tag', tag);
  const res = await fetch(`${API_URL}/notes?${params.toString()}`);
  const body = await handleResponse(res);
  return body.data;
}

export async function createNote(note) {
  const res = await fetch(`${API_URL}/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(note),
  });
  const body = await handleResponse(res);
  return body.data;
}

export async function updateNote(id, note) {
  const res = await fetch(`${API_URL}/notes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(note),
  });
  const body = await handleResponse(res);
  return body.data;
}

export async function deleteNote(id) {
  const res = await fetch(`${API_URL}/notes/${id}`, { method: 'DELETE' });
  return handleResponse(res);
}
