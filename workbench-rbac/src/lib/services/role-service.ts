import type { Role, RoleInput } from "@/lib/types";
import { isPermissionId, sortPermissionIds } from "@/lib/data/permissions";
import { readRole, readRoles, writeRole } from "@/lib/data/store";

export type ServiceResult<T> = { ok: true; value: T } | { ok: false; status: number; error: string };

export function getRoles(): Role[] {
  return readRoles();
}

export function createRole(input: unknown): ServiceResult<Role> {
  const validation = parseRoleInput(input);
  if (!validation.ok) {
    return validation;
  }

  const duplicate = findRoleByName(validation.value.name);
  if (duplicate) {
    return { ok: false, status: 409, error: "Role name already exists" };
  }

  const role: Role = {
    id: `role-${crypto.randomUUID()}`,
    ...validation.value,
  };

  return { ok: true, value: writeRole(role) };
}

export function updateRole(roleId: string, input: unknown): ServiceResult<Role> {
  const existingRole = readRole(roleId);
  if (!existingRole) {
    return { ok: false, status: 404, error: "Role not found." };
  }

  const validation = parseRoleInput(input);
  if (!validation.ok) {
    return validation;
  }

  const duplicate = findRoleByName(validation.value.name, roleId);
  if (duplicate) {
    return { ok: false, status: 409, error: "Role name already exists" };
  }

  return {
    ok: true,
    value: writeRole({
      id: roleId,
      ...validation.value,
    }),
  };
}

function findRoleByName(name: string, ignoredRoleId?: string): Role | undefined {
  const normalizedName = normalizeRoleName(name);
  return readRoles().find((role) => role.id !== ignoredRoleId && normalizeRoleName(role.name) === normalizedName);
}

function normalizeRoleName(name: string): string {
  return name.trim().toLocaleLowerCase();
}

function parseRoleInput(input: unknown): ServiceResult<RoleInput> {
  if (!isRecord(input)) {
    return { ok: false, status: 400, error: "Request body must be an object." };
  }

  const name = typeof input.name === "string" ? input.name.trim() : "";
  const description = typeof input.description === "string" ? input.description.trim() : "";
  const rawPermissionIds = input.permissionIds;

  if (!name) {
    return { ok: false, status: 400, error: "Role name is required." };
  }

  if (!Array.isArray(rawPermissionIds) || rawPermissionIds.length === 0) {
    return { ok: false, status: 400, error: "Select at least one permission." };
  }

  if (!rawPermissionIds.every(isPermissionId)) {
    return { ok: false, status: 400, error: "Role contains an unknown permission id." };
  }

  const permissionIds = sortPermissionIds(Array.from(new Set(rawPermissionIds)));

  return {
    ok: true,
    value: {
      name,
      description,
      permissionIds,
    },
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
