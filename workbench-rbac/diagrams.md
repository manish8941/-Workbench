# Diagrams

## Class Diagram

```mermaid
classDiagram
  class Permission {
    string id
    string resource
    string action
    string label
  }

  class Role {
    string id
    string name
    string description
    string[] permissionIds
  }

  class User {
    string id
    string name
    string email
    string[] roleIds
  }

  Role --> Permission : references permissionIds
  User --> Role : references roleIds
```

## Sequence Diagram

```mermaid
sequenceDiagram
  participant Admin
  participant Frontend
  participant ApiRoute as API route
  participant Service as service function
  participant Store as in-memory store

  Admin->>Frontend: Assign role to user
  Frontend->>ApiRoute: POST /api/users/:userId/roles
  ApiRoute->>Service: assignRoleToUser(userId, roleId)
  Service->>Store: read user and role
  Service->>Store: update user's roleIds
  Store-->>Service: updated user
  Service-->>ApiRoute: user response
  ApiRoute-->>Frontend: assigned roles
  Frontend->>ApiRoute: GET /api/users/:userId/effective-permissions
  ApiRoute->>Service: resolveEffectivePermissions(userId)
  Service->>Store: read user roles
  Service-->>ApiRoute: unioned permission list
  ApiRoute-->>Frontend: effective permissions
  Frontend-->>Admin: Render combined permissions
```

## Permission Resolution Flow

```mermaid
flowchart TD
  A[Fetch user] --> B[Read roleIds]
  B --> C{More roles?}
  C -->|Yes| D[Fetch role permissionIds]
  D --> E[Add permissionIds to Set]
  E --> C
  C -->|No| F[Sort by permission catalog order]
  F --> G[Return permission array]
```
