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

Open `http://localhost:5173` — the app talks to the API automatically.

---

## Push to GitHub

From the `quicknotes` root:

```bash
git init
git add .
git commit -m "Initial commit: QuickNotes MERN app"
git branch -M main
git remote add origin https://github.com/<your-username>/quicknotes.git
git push -u origin main
```

---

## Deploy (free tier friendly)

**Database — MongoDB Atlas**
1. Create a free cluster at mongodb.com/atlas.
2. Add a database user and allow network access from anywhere (`0.0.0.0/0`)
   for simplicity, or restrict to your host's IPs.
3. Copy the connection string — this is your `MONGO_URI`.

**Backend — Render (or Railway)**
1. New Web Service → connect your GitHub repo → set root directory to
   `backend`.
2. Build command: `npm install`. Start command: `npm start`.
3. Environment variables: `MONGO_URI`, `PORT` (Render sets this
   automatically, you can omit it), `CLIENT_ORIGIN` = your deployed
   frontend URL (set this after step below, then redeploy).
4. Deploy — note the resulting API URL, e.g. `https://quicknotes-api.onrender.com`.

**Frontend — Vercel (or Netlify)**
1. New Project → import the same repo → set root directory to `frontend`.
2. Build command: `npm run build`. Output directory: `dist`.
3. Environment variable: `VITE_API_URL` = `https://quicknotes-api.onrender.com/api`.
4. Deploy — note the resulting URL, e.g. `https://quicknotes.vercel.app`.
5. Go back to the backend's `CLIENT_ORIGIN` env var, set it to this
   frontend URL, and redeploy the backend so CORS allows it.

Once both are live, your app is fully deployed end-to-end.

---

## Talking points for your placement interview

- **REST API design:** resource-based routes, proper HTTP status codes,
  centralized error middleware, Mongoose schema validation.
- **Persistence:** MongoDB with a text-search-ready schema (`text` index on
  title/content/tag) and Atlas for cloud hosting.
- **Frontend architecture:** component-driven React, lifted state in `App.jsx`,
  a thin `api/` layer separating network calls from UI, controlled forms with
  client-side validation.
- **UX details:** instant client-side filtering layered on top of
  server-side search/tag filtering, optimistic-feeling pin/unpin, empty and
  loading states, responsive masonry-style grid.
