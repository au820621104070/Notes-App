# NoteNest

**Your thoughts, organized your way.**

## About

NoteNest is a full-stack note-taking application built as part of the Cognetix Technology Full Stack Developer Internship (Intermediate Stage – Task 3). It lets a user register, log in, and manage their own private notes — create, edit, pin, color-label, search, and delete — with a JWT-secured backend so that every user only ever sees their own notes.

## Features

- Secure registration and login with hashed passwords (bcrypt) and JWT sessions
- Full note CRUD: create, read, update, delete
- Notes are scoped per user — no one can view or edit another user's notes
- Search notes by title or content
- Pin important notes to the top of the list
- Color labels for quick visual sorting
- Character count while writing
- Dark mode toggle (saved across sessions)
- Friendly loading, empty, and error states
- Fully responsive layout (mobile, tablet, desktop)

## Tech Stack

**Frontend:** React, React Router, Axios, Vite, CSS3

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, CORS, dotenv

## Project Structure

```
NoteNest/
├── backend/
│   ├── config/db.js
│   ├── controllers/authController.js
│   ├── controllers/noteController.js
│   ├── middleware/authMiddleware.js
│   ├── models/User.js
│   ├── models/Note.js
│   ├── routes/authRoutes.js
│   ├── routes/noteRoutes.js
│   ├── server.js
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/api.js
    │   ├── context/AuthContext.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    └── index.html
```

## Installation

Clone the repository, then install dependencies for both parts of the app:

```bash
cd NoteNest/backend
npm install

cd ../frontend
npm install
```

## Environment Variables

Inside `backend/`, copy `.env.example` to `.env` and fill in your own values:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

## Running the Backend

```bash
cd backend
npm run dev
```

The API will start on `http://localhost:5000` (or whatever `PORT` you set).

## Running the Frontend

```bash
cd frontend
npm run dev
```

The app will start on `http://localhost:5173` and talk to the backend at `http://localhost:5000`.

## API Endpoints

### Authentication

| Method | Endpoint         | Description         |
|--------|------------------|----------------------|
| POST   | `/auth/register` | Create a new account |
| POST   | `/auth/login`    | Log in and get a token |

### Notes (all require `Authorization: Bearer <token>`)

| Method | Endpoint        | Description               |
|--------|-----------------|----------------------------|
| POST   | `/notes/create` | Create a new note          |
| GET    | `/notes`        | Get all of your notes      |
| GET    | `/notes/:id`    | Get a single note          |
| PUT    | `/notes/:id`    | Update a note              |
| DELETE | `/notes/:id`    | Delete a note              |

## Authentication Flow

1. User registers → password is hashed with bcrypt → user is saved in MongoDB
2. User logs in → credentials are checked → a JWT is generated and returned
3. Frontend stores the token and attaches it to every request to `/notes/*`
4. Backend middleware verifies the token before letting the request through
5. Only notes belonging to that verified user are returned or modified
6. Logging out clears the stored token and user info

## Screenshots Placeholder

_Add screenshots of the login page, dashboard, and note editor here before publishing._

## Future Improvements

- Note tags/categories in addition to color labels
- Rich text formatting in the editor
- Shared/collaborative notes
- Password reset via email
- Pagination for users with a large number of notes

## Author

Built as an internship project for Cognetix Technology.
