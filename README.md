# CIS 3339 Homework 1 – Student Management System

Vue 3 (Composition API) + Vue Router + Pinia frontend, Express REST API, MongoDB (Mongoose) storage.

## Required software
- Node.js 18+ and npm
- MongoDB Community Edition running locally (no authentication)
- A modern web browser

## Environment variables
The real `.env` file is committed at the repository root:

```
MONGODB_URI=mongodb://127.0.0.1:27017/cis3339_homework1
PORT=3000
```

The database, collections and indexes are created automatically on first start. No seed, import or migration step is needed.

## Start MongoDB locally
- macOS (Homebrew): `brew services start mongodb-community`
- Windows: start the **MongoDB** service (Services app) or run `mongod`
- Linux (systemd): `sudo systemctl start mongod`

## Install, build, run
```bash
npm install        # installs root, backend and frontend dependencies
npm run build      # builds the Vue app into frontend/dist
npm start          # starts Express (serves the API and the built app)
```

Open **http://localhost:3000**. Refreshing routed pages (`/courses`, `/enrollments`) works because Express falls back to `index.html`.

## Development (optional)
Run `npm run dev:api` and `npm run dev:web` in two terminals, then open http://localhost:5173 (Vite proxies `/api` to port 3000).

## REST API
| Method | Path | Purpose |
|---|---|---|
| GET | `/api/students?search=` | List / search students (name or ID) |
| POST | `/api/students` | Add student `{name, studentId, phone, zip}` |
| DELETE | `/api/students/:id` | Delete student and their enrollments |
| GET | `/api/courses` | List courses |
| POST | `/api/courses` | Add course `{courseId, name}` |
| DELETE | `/api/courses/:id` | Delete course and its enrollments |
| GET | `/api/courses/:id/students` | Course roster |
| POST | `/api/enrollments` | Enroll `{studentId, courseId}` (Mongo `_id`s) |
| DELETE | `/api/enrollments/:id` | Remove an enrollment |

Errors are JSON `{ "error": "..." }` with 400 (validation), 404 (not found), 409 (duplicate), 503 (database down).

## Data integrity
- Unique indexes: student ID, course ID (case-insensitive), and (student, course) enrollment pair.
- Enrollments are only created for existing students and courses.
- Deleting a student or course also deletes the related enrollments.
