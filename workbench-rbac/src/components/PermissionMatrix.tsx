"use client";

import type { PermissionGroup, PermissionId } from "@/lib/types";

interface PermissionMatrixProps {
  groups: PermissionGroup[];
  selectedPermissionIds: PermissionId[];
  disabled?: boolean;
  onToggle: (permissionId: PermissionId) => void;
}

export function PermissionMatrix({ groups, selectedPermissionIds, disabled = false, onToggle }: PermissionMatrixProps) {
  const selected = new Set(selectedPermissionIds);

  return (
    <div className="matrix">
      {groups.map((group) => (
        <div key={group.resource} className="matrix-row">
          <div className="matrix-resource">{group.label}</div>
          <div className="matrix-actions">
            {group.permissions.map((permission) => (
              <label key={permission.id} className="check-pill">
                <input
                  type="checkbox"
                  checked={selected.has(permission.id)}
                  disabled={disabled}
                  onChange={() => onToggle(permission.id)}
                />
                {permission.label}
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
