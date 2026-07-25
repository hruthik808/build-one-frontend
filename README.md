# BuildOne Project Command

React 19 + Vite + TypeScript frontend for the supplied Spring Boot API.

## Run

```bash
npm install
npm run dev
```

The API base URL defaults to `http://localhost:8080`. To override it, create `.env` from `.env.example`.

## Authentication

Sign-in uses `POST /api/auth/login`. The returned JWT is saved as `jwt` in local storage and Axios automatically includes it as `Authorization: Bearer <token>` on subsequent API requests. New accounts use the supplied `POST /api/auth/register` endpoint. The sidebar and header greet the signed-in user by their first name, taken from the JWT when available or the registration name/email fallback.

## API coverage

- `/dashboard`
- Employee, project, and task CRUD
- Task project/employee filtering
- Project-scoped document upload, download, and delete
- All four report endpoints and audit logs

Profile and settings are UI-only because the provided API schema does not define endpoints for them.
