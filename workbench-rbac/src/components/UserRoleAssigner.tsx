"use client";

import { MinusCircle, PlusCircle } from "lucide-react";
import { useMemo, useState } from "react";

import type { Role, User } from "@/lib/types";

interface UserRoleAssignerProps {
  users: User[];
  roles: Role[];
  selectedUser: User | null;
  busy: boolean;
  onSelectUser: (userId: string) => void;
  onAssignRole: (roleId: string) => Promise<void>;
  onUnassignRole: (roleId: string) => Promise<void>;
}

export function UserRoleAssigner({
  users,
  roles,
  selectedUser,
  busy,
  onSelectUser,
  onAssignRole,
  onUnassignRole,
}: UserRoleAssignerProps) {
  const [roleToAssign, setRoleToAssign] = useState("");
  const assignedRoles = useMemo(() => {
    if (!selectedUser) {
      return [];
    }

    return selectedUser.roleIds.map((roleId) => roles.find((role) => role.id === roleId)).filter((role): role is Role => Boolean(role));
  }, [roles, selectedUser]);

  const availableRoles = selectedUser ? roles.filter((role) => !selectedUser.roleIds.includes(role.id)) : [];

  async function handleAssign() {
    if (!roleToAssign) {
      return;
    }

    await onAssignRole(roleToAssign);
    setRoleToAssign("");
  }

  return (
    <div className="field-stack">
      <div className="user-list">
        {users.map((user) => (
          <button
            key={user.id}
            className={`list-button ${selectedUser?.id === user.id ? "active" : ""}`}
            type="button"
            onClick={() => onSelectUser(user.id)}
          >
            <span className="row-title">
              <strong>{user.name}</strong>
              <span className="status-pill">{user.roleIds.length} roles</span>
            </span>
            <span className="muted">{user.email}</span>
          </button>
        ))}
      </div>

      {selectedUser ? (
        <div className="field-stack">
          <div>
            <label>
              <span>Assign role to {selectedUser.name}</span>
              <select value={roleToAssign} disabled={busy || availableRoles.length === 0} onChange={(event) => setRoleToAssign(event.target.value)}>
                <option value="">{availableRoles.length === 0 ? "All roles assigned" : "Choose a role"}</option>
                {availableRoles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="toolbar">
              <button className="primary-button" type="button" disabled={busy || !roleToAssign} onClick={handleAssign}>
                <PlusCircle size={16} />
                Assign
              </button>
            </div>
          </div>

          <div>
            <h3>Current roles</h3>
            {assignedRoles.length > 0 ? (
              <div className="role-list">
                {assignedRoles.map((role) => (
                  <div key={role.id} className="role-row">
                    <span className="row-title">
                      <strong>{role.name}</strong>
                      <button className="danger-button" type="button" disabled={busy} onClick={() => onUnassignRole(role.id)}>
                        <MinusCircle size={15} />
                        Remove
                      </button>
                    </span>
                    <p className="muted">{role.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty">This user has no assigned roles.</div>
            )}
          </div>
        </div>
      ) : (
        <div className="empty">Select a user to manage assignments.</div>
      )}
    </div>
  );
}
