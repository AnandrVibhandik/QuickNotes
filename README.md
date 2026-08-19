# QuickNotes

A lightweight, distraction-free note-taking web app. Create, edit, pin, and
instantly search/filter your notes with a clean UI backed by a REST API and
MongoDB for persistent storage.

**Stack:** React (Vite) · Node.js · Express.js · MongoDB (Mongoose)

---

## Features

- Create, read, update, and delete notes (full CRUD)
- Instant client-side search across title and content, plus server-side
  search/tag filtering via the API
- Pin important notes to the top
- Category tags (general / work / personal / idea)
- Responsive, minimal UI that works from mobile to desktop
- Centralized error handling and input validation on both ends

## Project structure

```
quicknotes/
├── backend/                 Express REST API
│   ├── config/db.js         MongoDB connection
│   ├── models/Note.js       Mongoose schema
│   ├── controllers/         Route handlers (CRUD logic)
│   ├── routes/               API routes
│   ├── middleware/           Error handler
│   └── server.js             App entry point
└── frontend/                 React (Vite) client
    └── src/
        ├── api/notes.js      Fetch wrapper for the API
        ├── components/       Navbar, SearchBar, NoteCard, NoteForm, NoteGrid
        └── App.jsx           App state & data flow
```

## API reference

Base URL: `/api/notes`

| Method | Endpoint          | Description                          |
|--------|-------------------|---------------------------------------|
| GET    | `/api/notes`      | List notes. Query: `?search=&tag=`   |
| GET    | `/api/notes/:id`  | Get a single note                    |
| POST   | `/api/notes`      | Create a note                        |
| PUT    | `/api/notes/:id`  | Update a note                        |
| DELETE | `/api/notes/:id`  | Delete a note                        |

Note schema: `title` (required), `content` (required), `tag` (default
`general`), `pinned` (default `false`), `createdAt`, `updatedAt`.

---

## Run it locally

### Prerequisites
- Node.js 18+
- A MongoDB instance — either local (`mongod`) or a free
  [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env      # then edit MONGO_URI if needed
npm run dev                # starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env      # points VITE_API_URL at your backend
npm run dev                # starts on http://localhost:5173
```


---




