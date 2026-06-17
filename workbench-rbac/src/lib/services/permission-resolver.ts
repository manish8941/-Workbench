import type { EffectivePermissionsResponse, Permission, Role } from "@/lib/types";
import { permissions } from "@/lib/data/permissions";
import { readRole, readUser } from "@/lib/data/store";
import type { ServiceResult } from "@/lib/services/role-service";

export function resolveEffectivePermissions(userId: string): ServiceResult<EffectivePermissionsResponse> {
  const user = readUser(userId);
  if (!user) {
    return { ok: false, status: 404, error: "User not found." };
  }

  const assignedRoles = user.roleIds.map(readRole).filter((role): role is Role => Boolean(role));
  const grantedPermissionIds = new Set(assignedRoles.flatMap((role) => role.permissionIds));
  const effectivePermissions: Permission[] = permissions.filter((permission) => grantedPermissionIds.has(permission.id));

  return {
    ok: true,
    value: {
      user,
      roles: assignedRoles,
      permissions: effectivePermissions,
    },
  };
}
