import type { RoleAssignmentRequest, User } from "@/lib/types";
import { readRole, readUser, readUsers, writeUser } from "@/lib/data/store";
import type { ServiceResult } from "@/lib/services/role-service";

export function getUsers(): User[] {
  return readUsers();
}

export function getUser(userId: string): ServiceResult<User> {
  const user = readUser(userId);
  if (!user) {
    return { ok: false, status: 404, error: "User not found." };
  }

  return { ok: true, value: user };
}

export function assignRoleToUser(userId: string, input: unknown): ServiceResult<User> {
  const request = parseRoleAssignment(input);
  if (!request.ok) {
    return request;
  }

  const user = readUser(userId);
  if (!user) {
    return { ok: false, status: 404, error: "User not found." };
  }

  if (!readRole(request.value.roleId)) {
    return { ok: false, status: 404, error: "Role not found." };
  }

  if (user.roleIds.includes(request.value.roleId)) {
    return { ok: true, value: user };
  }

  return { ok: true, value: writeUser({ ...user, roleIds: [...user.roleIds, request.value.roleId] }) };
}

export function unassignRoleFromUser(userId: string, input: unknown): ServiceResult<User> {
  const request = parseRoleAssignment(input);
  if (!request.ok) {
    return request;
  }

  const user = readUser(userId);
  if (!user) {
    return { ok: false, status: 404, error: "User not found." };
  }

  if (!user.roleIds.includes(request.value.roleId)) {
    return { ok: true, value: user };
  }

  return {
    ok: true,
    value: writeUser({
      ...user,
      roleIds: user.roleIds.filter((roleId) => roleId !== request.value.roleId),
    }),
  };
}

function parseRoleAssignment(input: unknown): ServiceResult<RoleAssignmentRequest> {
  if (!isRecord(input)) {
    return { ok: false, status: 400, error: "Request body must be an object." };
  }

  if (typeof input.roleId !== "string" || !input.roleId.trim()) {
    return { ok: false, status: 400, error: "roleId is required." };
  }

  return { ok: true, value: { roleId: input.roleId.trim() } };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
