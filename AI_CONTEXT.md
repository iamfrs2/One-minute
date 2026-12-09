# AI Project Context

## Project
Multi-vendor commerce platform in the existing `iamfrs2/One-minute` repository.

## Technology
- Frontend: Angular + TypeScript (`apps/admin`)
- Backend: Node.js + Express + TypeScript (`backend`)
- Database: PostgreSQL + Prisma
- Workspace: pnpm

## Roles
- SUPER_ADMIN
- SHOP_OWNER
- CUSTOMER
- DELIVERY_BOY

## Current milestone
Super Admin-only login and a placeholder administrator dashboard. Shop Owner, Customer, and Delivery Boy login flows are not part of this first milestone. Dashboard features will be defined by the product owner later.

## Engineering rules
- Read existing code and docs before changing files.
- Prefer TypeScript.
- Enforce shop-level data isolation on the server; never trust client-supplied shop IDs for authorization.
- Validate incoming data and centralize error handling.
- Keep secrets in environment variables; never commit credentials.
- Add/update tests for behavior changes.
- Update docs and development status when decisions or features change.

## Security note
The admin login endpoint rejects accounts whose role is not SUPER_ADMIN. Current authentication is an initial development implementation. Access tokens are held in Angular memory and expire after 15 minutes. Do not treat it as production-ready. Implement refresh-token rotation, secure session handling, CSRF protection, protected API middleware, and a security review before real users or sensitive data are introduced.
