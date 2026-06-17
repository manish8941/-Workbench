"use client";

import { Save, X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

import { PermissionMatrix } from "@/components/PermissionMatrix";
import type { PermissionGroup, PermissionId, Role, RoleInput } from "@/lib/types";

interface RoleFormProps {
  groups: PermissionGroup[];
  role: Role | null;
  saving: boolean;
  onCancelEdit: () => void;
  onSubmit: (input: RoleInput) => Promise<void>;
}

const emptySelection: PermissionId[] = [];

export function RoleForm({ groups, role, saving, onCancelEdit, onSubmit }: RoleFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [permissionIds, setPermissionIds] = useState<PermissionId[]>(emptySelection);

  useEffect(() => {
    setName(role?.name ?? "");
    setDescription(role?.description ?? "");
    setPermissionIds(role ? role.permissionIds : emptySelection);
  }, [role]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSubmit({ name, description, permissionIds });
    if (!role) {
      setName("");
      setDescription("");
      setPermissionIds(emptySelection);
    }
  }

  function togglePermission(permissionId: PermissionId) {
    setPermissionIds((current) => {
      if (current.includes(permissionId)) {
        return current.filter((id) => id !== permissionId);
      }

      return [...current, permissionId];
    });
  }

  return (
    <form className="field-stack" onSubmit={handleSubmit}>
      <label>
        <span>Role name</span>
        <input
          value={name}
          disabled={saving}
          onChange={(event) => setName(event.target.value)}
          placeholder="Project Editor"
        />
      </label>
      <label>
        <span>Description</span>
        <textarea
          value={description}
          disabled={saving}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Short note about when this role should be used"
        />
      </label>
      <div>
        <label>
          <span>Permissions</span>
        </label>
        <PermissionMatrix
          groups={groups}
          selectedPermissionIds={permissionIds}
          disabled={saving}
          onToggle={togglePermission}
        />
      </div>
      <div className="form-actions">
        <button className="primary-button" type="submit" disabled={saving}>
          <Save size={16} />
          {role ? "Save role" : "Create role"}
        </button>
        {role ? (
          <button className="secondary-button" type="button" disabled={saving} onClick={onCancelEdit}>
            <X size={16} />
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}
