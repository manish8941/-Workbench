"use client";

import { CheckCircle2 } from "lucide-react";

import type { Permission, PermissionGroup, Role, User } from "@/lib/types";

interface EffectivePermissionsViewProps {
  groups: PermissionGroup[];
  user: User | null;
  roles: Role[];
  permissions: Permission[];
  loading: boolean;
}

export function EffectivePermissionsView({ groups, user, roles, permissions, loading }: EffectivePermissionsViewProps) {
  if (!user) {
    return <div className="empty">Choose a user to preview their combined permissions.</div>;
  }

  if (loading) {
    return <div className="empty">Resolving permissions...</div>;
  }

  const grantedIds = new Set(permissions.map((permission) => permission.id));

  return (
    <div className="field-stack">
      <div>
        <p className="muted">
          {user.name} receives {permissions.length} permissions from{" "}
          {roles.length === 1 ? "1 assigned role" : `${roles.length} assigned roles`}.
        </p>
        <div className="chip-row">
          {roles.length > 0 ? roles.map((role) => <span key={role.id} className="chip">{role.name}</span>) : <span className="chip">No roles assigned</span>}
        </div>
      </div>

      <div className="permission-list">
        {groups.map((group) => {
          const grantedInGroup = group.permissions.filter((permission) => grantedIds.has(permission.id));

          return (
            <div key={group.resource} className="role-row">
              <span className="row-title">
                <strong>{group.label}</strong>
                <span className="status-pill">
                  {grantedInGroup.length}/{group.permissions.length}
                </span>
              </span>
              <div className="chip-row">
                {group.permissions.map((permission) => (
                  <span key={permission.id} className={grantedIds.has(permission.id) ? "grant-chip" : "chip"}>
                    {grantedIds.has(permission.id) ? <CheckCircle2 size={13} /> : null}
                    {permission.label}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
