# AI Project Context

## Project
Multi-vendor commerce platform.

## Technology direction
- Backend: Node.js, TypeScript, Express, REST API
- Frontend: Angular and TypeScript, with separate applications in one workspace
- Database: PostgreSQL with Prisma
- Package manager: pnpm

## Roles
- super_admin
- shop_owner
- customer
- delivery_boy

## Core modules
Authentication and authorization, shops, shop owners, products, categories, inventory, orders, delivery management, offers and coupons, banners, payments, reporting, and notifications.

## Engineering rules
- Read the existing code and documentation before making changes.
- Use TypeScript by default.
- Enforce shop-level data isolation on the server; never trust a client-supplied shop ID for authorization.
- Validate incoming data and use centralized error handling.
- Keep secrets in environment variables; never commit credentials.
- Add or update tests for behavior changes.
- Update relevant documentation when architecture or project decisions change.

## Current status
Project foundation is being established. Inspect the repository before implementing modules and keep this file aligned with the actual codebase.
