# TaskFlow – Task Tracker App

A full-stack personal task tracker built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- User registration and login with JWT authentication
- Task CRUD (create, read, update, delete)
- Search tasks by title
- Filter by status (Pending / In Progress / Completed) and priority (Low / Medium / High)
- Sort by due date or creation date
- Pagination
- Task summary grouped by status (aggregation)
- Responsive dashboard UI with Tailwind CSS

## Tech Stack

| Layer    | Technologies |
|----------|--------------|
| Frontend | React 19, Vite, Tailwind CSS v4, React Router, Axios, Lucide React |
| Backend  | Node.js, Express, JWT, bcryptjs, express-validator, Helmet, CORS, dotenv |
| Database | MongoDB, Mongoose |

## Project Structure

```
├── frontend/          # React + Vite app
│   └── src/
│       ├── components/   # common, layout, tasks, dashboard
│       ├── pages/        # Login, Register, Dashboard, NotFound
│       ├── services/     # axios API client
│       └── context/      # AuthContext
└── backend/           # Express API
    ├── config/           # database connection
    ├── controllers/      # auth & task controllers
    ├── middleware/       # auth, error, validation
    ├── models/           # User, Task (Mongoose)
    ├── routes/           # authRoutes, taskRoutes
    ├── validators/       # express-validator rules
    └── utils/
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB running locally (or a MongoDB Atlas connection string)

### Backend

```bash
cd backend
cp .env.example .env   # then edit MONGO_URI / JWT_SECRET
npm install
npm run dev            # starts on http://localhost:5000
```

Health check: `GET http://localhost:5000/api/health`

### Frontend

```bash
cd frontend
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev            # starts on http://localhost:5173
```

## API Overview

### Auth

| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| POST   | `/api/auth/register`  | Register new user    |
| POST   | `/api/auth/login`     | Login, returns JWT   |
| GET    | `/api/auth/me`        | Current user profile |

### Tasks (all require `Authorization: Bearer <token>`)

| Method | Endpoint                    | Description                        |
|--------|-----------------------------|------------------------------------|
| POST   | `/api/tasks`                | Create task                        |
| GET    | `/api/tasks`                | List tasks (search/filter/sort/page)|
| GET    | `/api/tasks/stats`          | Task counts grouped by status      |
| GET    | `/api/tasks/:id`            | Get single task                    |
| PUT    | `/api/tasks/:id`            | Update task                        |
| DELETE | `/api/tasks/:id`            | Delete task                        |

Query parameters for `GET /api/tasks`:

- `search` – case-insensitive title search
- `status` – `Pending` | `In Progress` | `Completed`
- `priority` – `Low` | `Medium` | `High`
- `sortBy` – `dueDate` (default `createdAt`)
- `order` – `asc` | `desc` (default `desc`)
- `page`, `limit` – pagination (limit max 100)

Response includes `data`, `currentPage`, `totalPages`, `totalTasks`, `hasNextPage`, `hasPrevPage`.

## Authentication & Token Storage

The JWT is stored in `localStorage` and sent as an `Authorization: Bearer` header.

**Trade-off:** `localStorage` is simple and survives page refreshes, but it is readable by any JavaScript running on the page, so it is more exposed to XSS attacks than an `httpOnly` cookie. For this small personal project this is an acceptable, documented choice. For production apps, prefer `httpOnly` + `Secure` + `SameSite` cookies, CSRF protection, and short-lived access tokens with refresh tokens.

Passwords are hashed with bcryptjs (cost 12) and never returned by the API. JWT secrets and DB credentials live only in `.env`, which is git-ignored.

## Deployment

### Backend → Render

1. Push the repo to GitHub (done).
2. On [render.com](https://render.com), create a **New → Web Service** and connect the repo.
3. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add environment variables:
   - `NODE_ENV=production`
   - `MONGO_URI=<your MongoDB Atlas URI>`
   - `JWT_SECRET=<long random string>`
   - `JWT_EXPIRE=7d`
   - `CLIENT_URL=https://<your-frontend>.vercel.app`
5. Deploy — Render gives you a URL like `https://taskflow-api.onrender.com`.

Note: Render's free tier sleeps after inactivity; the first request may take ~30s.

### Frontend → Vercel

1. On [vercel.com](https://vercel.com), **Add New → Project** and import the repo.
2. Settings:
   - **Root Directory**: `frontend`
   - Framework preset: Vite (auto-detected)
   - Build Command: `npm run build` · Output Directory: `dist`
3. Add environment variable:
   - `VITE_API_URL=https://<your-backend>.onrender.com/api`
4. Deploy — you get `https://<project>.vercel.app`.
5. After the Vercel URL is known, set `CLIENT_URL` on Render to that URL and redeploy.

`frontend/vercel.json` already includes the SPA rewrite so React Router works on refresh.

## Database Indexes

- `User.email` – unique index
- `Task (user, dueDate)` – compound index
- `Task (user, status)` – compound index
