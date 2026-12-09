# One Minute Commerce

A multi-vendor commerce platform. The first milestone is an administrator login and dashboard shell.

## Stack
- Angular + TypeScript admin application: `apps/admin`
- Node.js + Express + TypeScript API: `backend`
- PostgreSQL + Prisma
- pnpm workspace

## Local setup

Requirements: Node.js 22+, pnpm 10+, and a PostgreSQL database.

1. Install dependencies: `corepack enable` then `pnpm install`.
2. Copy `backend/.env.example` to `backend/.env` and set a PostgreSQL `DATABASE_URL`, a random `JWT_SECRET` (32+ characters), and initial Super Admin details.
3. Generate the Prisma client: `pnpm --filter @one-minute/api db:generate`.
4. Create the first migration: `pnpm --filter @one-minute/api exec prisma migrate dev --name init`.
5. Create the Super Admin: `pnpm --filter @one-minute/api db:seed`.
6. Start the API: `pnpm dev:api`.
7. In another terminal, start Angular: `pnpm dev:admin`.
8. Open `http://localhost:4200`.

The login endpoint is `POST /api/v1/auth/login`. The initial dashboard is intentionally a placeholder until the dashboard requirements are supplied.

## Deployment
See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). Provider accounts and environment variables must be configured before the app can be deployed. Free services have usage limits and may sleep or scale to zero.

## Project context
See [AI_CONTEXT.md](AI_CONTEXT.md) and [docs/DEVELOPMENT_STATUS.md](docs/DEVELOPMENT_STATUS.md).

## Security status
This is an initial development milestone, not production-ready authentication. The access token is held in memory and expires after 15 minutes; page refresh signs the user out. Add refresh-token rotation, secure session cookies/CSRF protection, protected API middleware, audit logging, and production security review before handling real users or sensitive data.
