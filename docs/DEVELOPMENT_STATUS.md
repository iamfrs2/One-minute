# Development status

## Current milestone
Super Admin-only login and dashboard shell.

- [x] Repository workspace scaffold
- [x] Angular admin login and placeholder dashboard UI
- [x] Express login endpoint with Argon2 password verification and rate limiting
- [x] Restrict admin login to SUPER_ADMIN role
- [x] Prisma User model and Super Admin seed script
- [ ] Install dependencies and verify builds
- [ ] Create Neon database and apply migrations
- [ ] Deploy API and frontend
- [ ] Configure production CORS and secrets
- [ ] Add refresh-token/session handling and CSRF protections before production use
- [ ] Expand dashboard based on product-owner requirements

## Important
The login returns a short-lived access token held in Angular memory; a browser refresh signs the user out. This is an initial development implementation, not production-complete authentication. Add a secure session/refresh-token design before real users or sensitive data are introduced.
