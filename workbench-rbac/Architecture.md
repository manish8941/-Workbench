# Architecture

## Stack Choice

Workbench is implemented as a single Next.js App Router project because the assignment requires both frontend and backend behavior without authentication or persistence. Keeping the API routes and React screens in one TypeScript codebase makes the contract between the UI and service layer easy to review, while still preserving a clean separation between routes, services, in-memory data, and reusable components.

In-memory storage is intentional for this prototype. The assignment focuses on permission modeling and role assignment behavior, so adding a database would introduce setup work and migration concerns without improving the core evaluation surface. The data module owns the seeded roles and users, and service functions provide the only mutation path used by API routes.

## Data Model

Permissions are fixed constants grouped by resource and action. Roles store a `permissionIds` array, and users store a `roleIds` array. API responses return plain JSON objects so the frontend can render the same shapes the backend uses internally.

## Permission Resolution Strategy

Effective permissions are resolved with a plain `Set<string>` union. For a user, the resolver looks up each assigned role and adds every permission id from those roles to one Set, then returns the result sorted in the same order as the fixed permission catalog.

This fits the product rules because permissions are purely additive. No role revokes a permission granted by another role, and there is no deny or override behavior in the assignment. When two roles grant the same permission, the duplicate simply collapses in the Set, so overlap is handled without special conflict logic.

The permission universe is small and fixed at 19 permissions from the provided matrix, with only a few seeded users and roles. A Set union is O(roles times permissions per role), which is trivial at this scale and far easier for a reviewer to understand than a more compact encoding.

The resolver is a single pure function rather than an interface-driven strategy. There is only one merge behavior in the spec, so an `IPermissionResolver` abstraction would make the prototype look larger without making it clearer.

## Alternatives Considered

A bitmask implementation was considered and rejected for this take-home. Assigning each permission a fixed bit position and resolving roles with bitwise OR would make individual checks compact and fast at large scale, but it adds a registry, encode/decode logic, and review overhead. With 19 permissions and a small in-memory dataset, that indirection costs more readability than it returns in performance.

A cache for resolved permissions was also left out. Recomputing on read is simple and correct for the current scale; caching would be reasonable later if Workbench had many users, persistent storage, and frequent permission checks on a hot path.

## Future Improvements

- Persist roles and assignments in a database.
- Add authentication and authorization around the admin screens.
- Cache resolved permissions or precompute user grants if reads become hot.
- Revisit bitmask storage for very large teams or latency-sensitive permission checks.
- Add automated tests around validation and permission resolution.
