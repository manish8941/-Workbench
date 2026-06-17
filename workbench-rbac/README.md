# Workbench RBAC

Workbench RBAC is a small full-stack Next.js prototype for creating custom roles, assigning them to seeded users, and viewing the effective permissions a user receives from all assigned roles.

## Tech Stack

- Next.js App Router for frontend pages and backend API routes.
- TypeScript throughout the app, services, data store, and shared DTOs.
- React client components for the role builder and user assignment screens.
- In-memory storage seeded on server startup.

## Features

- Create custom roles from the fixed Workbench permission matrix.
- Edit role names, descriptions, and permissions.
- Assign and unassign roles for seeded users.
- Support multiple roles per user.
- View effective permissions after assigned roles are combined.
- Validate role input, including duplicate role names.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API Endpoints

- `GET /api/permissions` returns the fixed permission catalog grouped by resource.
- `GET /api/roles` returns all roles.
- `POST /api/roles` creates a role.
- `PUT /api/roles/:roleId` updates a role.
- `GET /api/users` returns seeded users.
- `GET /api/users/:userId` returns one user.
- `POST /api/users/:userId/roles` assigns a role.
- `DELETE /api/users/:userId/roles` unassigns a role.
- `GET /api/users/:userId/effective-permissions` returns resolved permissions.

## Permission Strategy

Users may have multiple roles. Effective permissions are resolved by taking a Set-based union of every permission granted by the user's assigned roles. Permissions are additive only, so overlapping grants collapse naturally and no role can revoke a permission from another role.

Data is stored in memory and resets when the dev server restarts.
