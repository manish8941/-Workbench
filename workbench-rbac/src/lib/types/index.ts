export type ResourceKey = "projects" | "tasks" | "members" | "billing" | "settings";

export type PermissionAction =
  | "view"
  | "create"
  | "edit"
  | "delete"
  | "archive"
  | "assign"
  | "invite"
  | "remove"
  | "update_role"
  | "update"
  | "download_invoices";

export type PermissionId = `${ResourceKey}:${PermissionAction}`;

export interface Permission {
  id: PermissionId;
  resource: ResourceKey;
  resourceLabel: string;
  action: PermissionAction;
  label: string;
}

export interface PermissionGroup {
  resource: ResourceKey;
  label: string;
  permissions: Permission[];
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissionIds: PermissionId[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  roleIds: string[];
}

export interface RoleInput {
  name: string;
  description: string;
  permissionIds: PermissionId[];
}

export interface RoleAssignmentRequest {
  roleId: string;
}

export interface ErrorResponse {
  error?: string;
  message?: string;
}

export interface PermissionsResponse {
  groups: PermissionGroup[];
}

export interface RolesResponse {
  roles: Role[];
}

export interface RoleResponse {
  role: Role;
}

export interface UsersResponse {
  users: User[];
}

export interface UserResponse {
  user: User;
}

export interface EffectivePermissionsResponse {
  user: User;
  roles: Role[];
  permissions: Permission[];
}
