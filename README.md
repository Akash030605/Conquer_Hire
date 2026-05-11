# Conquer Hire Platform

TanStack Start + React application for Conquer Hire marketing, lead capture, job applications, and admin operations.

## Backend/DB Features Added

- PostgreSQL + Prisma data layer
- API endpoints for leads, applications, and newsletter subscriptions
- Admin authentication and request management endpoints
- Admin UI routes for login, request listing, and request detail updates

## Environment Setup

1. Copy env template:

```bash
cp .env.example .env
```

2. Update `.env` values (at minimum):

- `DATABASE_URL`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `ADMIN_SESSION_SECRET`

## Install + Generate Prisma Client

```bash
npm install
npm run prisma:generate
```

## Apply Database Migration

```bash
npm run prisma:migrate
```

## Seed Initial Admin User

```bash
npm run prisma:seed
```

## Run App

```bash
npm run dev
```

## Build

```bash
npm run build
```

## API Endpoints

- `POST /api/leads`
- `POST /api/applications`
- `POST /api/newsletter/subscribe`
- `POST /api/admin/login`
- `POST /api/admin/logout`
- `GET /api/admin/me`
- `GET /api/admin/requests`
- `GET /api/admin/requests/:id?type=<lead|application|newsletter>`
- `PATCH /api/admin/requests/:id?type=<lead|application|newsletter>`

## Admin Routes

- `/admin/login`
- `/admin/requests`
- `/admin/requests/$id?type=lead|application|newsletter`

## Notes

- Request status enum: `new`, `in_progress`, `closed`, `spam`.
- Basic in-memory rate limiting and honeypot spam checks are enabled on public write endpoints.
- Resume upload is currently URL-based (`resumeUrl`) and can be upgraded later to object storage upload flow.
