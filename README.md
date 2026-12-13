# Event Tracker Frontend (Section 3 mini project)

Next.js (Pages Router) + Redux Toolkit + RTK Query + Tailwind CSS + shadcn/ui.
Works with the Section 2 backend (event-tracker API).

## Run

1. Start the backend (port 3000): `npm run dev` inside the backend project.
2. In this project:
   ```bash
   npm install
   cp .env.local.example .env.local   # BACKEND_URL=http://localhost:3000
   npm run dev                        # http://localhost:3001
   ```
3. Create an admin in the backend with `npm run seed:admin`, then log in here.

## Pages

| URL | Access |
|-----|--------|
| `/` | everyone, read-only table |
| `/login`, `/register` | guests only (`withGuestOnly` HOC) |
| `/admin/registrations` | admin only (`withAccessPermission` HOC), add/edit/delete |
