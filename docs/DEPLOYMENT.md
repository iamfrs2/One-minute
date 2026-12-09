# Deployment plan

Initial free-tier targets (availability and quotas can change):
- Angular admin: Cloudflare Pages.
- Express API: Render Free Web Service for development/demo use. It sleeps after 15 minutes of inactivity and can take about a minute to wake.
- PostgreSQL: Neon Free. Keep database credentials in Render environment variables and local .env files only.

Neon's Free plan currently advertises 1 GB storage and 100 compute-hours per project per month. Render's free Postgres is deliberately not selected because it expires after 30 days.

## Required environment variables
API service:
- DATABASE_URL
- JWT_SECRET (32+ random characters)
- FRONTEND_ORIGIN (deployed Angular origin)
- SUPER_ADMIN_NAME
- SUPER_ADMIN_EMAIL
- SUPER_ADMIN_PASSWORD (12+ characters; seed only)

Never commit real credentials. Create the database and run Prisma migrations and the seed command from a trusted environment. Do not enable public registration for administrator accounts.

## Deployment setup still required
Create provider accounts, connect this GitHub repository, configure build commands and environment variables, then add CI/CD deployment secrets. No provider has been connected or deployed yet.