# Event Tracker Frontend (Section 3 mini project)

Next.js (Pages Router) + Redux Toolkit + RTK Query + Tailwind CSS + shadcn/ui.
Works with the Section 2 backend (event-tracker API).

## Run

`docker compose up -d --build`

## Pages

| URL | Access |
|-----|--------|
| `/` | everyone, read-only table |
| `/login`, `/register` | guests only (`withGuestOnly` HOC) |
| `/admin/registrations` | admin only (`withAccessPermission` HOC), add/edit/delete |
