"use client";

import { Pencil } from "lucide-react";

import type { Role } from "@/lib/types";

interface RoleListProps {
  roles: Role[];
  activeRoleId: string | null;
  onEdit: (role: Role) => void;
}

export function RoleList({ roles, activeRoleId, onEdit }: RoleListProps) {
  if (roles.length === 0) {
    return <div className="empty">No roles have been created yet.</div>;
  }

  return (
    <div className="role-list">
      {roles.map((role) => (
        <button
          key={role.id}
          className={`list-button ${activeRoleId === role.id ? "active" : ""}`}
          type="button"
          onClick={() => onEdit(role)}
        >
          <span className="row-title">
            <strong>{role.name}</strong>
            <Pencil size={15} />
          </span>
          <span className="muted">{role.description || "No description"}</span>
          <span className="chip-row">
            <span className="chip">{role.permissionIds.length} permissions</span>
          </span>
        </button>
      ))}
    </div>
  );
}
