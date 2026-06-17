"use client";

import { useEffect, useMemo, useState } from "react";

import { EffectivePermissionsView } from "@/components/EffectivePermissionsView";
import { UserRoleAssigner } from "@/components/UserRoleAssigner";
import type {
  EffectivePermissionsResponse,
  ErrorResponse,
  Permission,
  PermissionGroup,
  PermissionsResponse,
  Role,
  RolesResponse,
  User,
  UserResponse,
  UsersResponse,
} from "@/lib/types";

export default function UsersPage() {
  const [groups, setGroups] = useState<PermissionGroup[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [effectiveRoles, setEffectiveRoles] = useState<Role[]>([]);
  const [effectivePermissions, setEffectivePermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);
  const [resolving, setResolving] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const selectedUser = useMemo(() => {
    return users.find((user) => user.id === selectedUserId) ?? null;
  }, [selectedUserId, users]);

  useEffect(() => {
    async function loadUsersWorkspace() {
      try {
        setLoading(true);
        const [permissionsResponse, rolesResponse, usersResponse] = await Promise.all([
          fetch("/api/permissions"),
          fetch("/api/roles"),
          fetch("/api/users"),
        ]);

        if (!permissionsResponse.ok || !rolesResponse.ok || !usersResponse.ok) {
          throw new Error("Could not load user assignments.");
        }

        const permissionsPayload = (await permissionsResponse.json()) as PermissionsResponse;
        const rolesPayload = (await rolesResponse.json()) as RolesResponse;
        const usersPayload = (await usersResponse.json()) as UsersResponse;

        setGroups(permissionsPayload.groups);
        setRoles(rolesPayload.roles);
        setUsers(usersPayload.users);
        setSelectedUserId(usersPayload.users[0]?.id ?? "");
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : "Could not load user assignments.");
      } finally {
        setLoading(false);
      }
    }

    void loadUsersWorkspace();
  }, []);

  useEffect(() => {
    if (!selectedUserId) {
      setEffectiveRoles([]);
      setEffectivePermissions([]);
      return;
    }

    void refreshEffectivePermissions(selectedUserId);
  }, [selectedUserId]);

  async function refreshEffectivePermissions(userId: string) {
    setResolving(true);
    setError("");

    try {
      const response = await fetch(`/api/users/${userId}/effective-permissions`);
      if (!response.ok) {
        throw new Error(await readError(response));
      }

      const payload = (await response.json()) as EffectivePermissionsResponse;
      setEffectiveRoles(payload.roles);
      setEffectivePermissions(payload.permissions);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not resolve permissions.");
    } finally {
      setResolving(false);
    }
  }

  async function assignRole(roleId: string) {
    await updateRoleAssignment("POST", roleId, "Role assigned.");
  }

  async function unassignRole(roleId: string) {
    await updateRoleAssignment("DELETE", roleId, "Role removed.");
  }

  async function updateRoleAssignment(method: "POST" | "DELETE", roleId: string, successMessage: string) {
    if (!selectedUser) {
      return;
    }

    setBusy(true);
    setError("");
    setNotice("");

    try {
      const response = await fetch(`/api/users/${selectedUser.id}/roles`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roleId }),
      });

      if (!response.ok) {
        throw new Error(await readError(response));
      }

      const payload = (await response.json()) as UserResponse;
      setUsers((current) => current.map((user) => (user.id === payload.user.id ? payload.user : user)));
      setNotice(successMessage);
      await refreshEffectivePermissions(payload.user.id);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update role assignment.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="page-shell">
      <section className="panel-header">
        <div>
          <p className="eyebrow">Users</p>
          <h1>Assign roles and inspect final access.</h1>
          <p className="intro">Seeded users are fixed for the prototype; this screen focuses on role assignment and permission resolution.</p>
        </div>
      </section>

      {loading ? <div className="empty">Loading users...</div> : null}
      {error ? <div className="alert">{error}</div> : null}
      {notice ? <div className="notice">{notice}</div> : null}

      {!loading ? (
        <section className="user-grid">
          <div className="panel">
            <div className="panel-header">
              <div>
                <h2>Assignments</h2>
                <p>{users.length} seeded users</p>
              </div>
            </div>
            <UserRoleAssigner
              users={users}
              roles={roles}
              selectedUser={selectedUser}
              busy={busy}
              onSelectUser={setSelectedUserId}
              onAssignRole={assignRole}
              onUnassignRole={unassignRole}
            />
          </div>

          <div className="panel">
            <div className="panel-header">
              <div>
                <h2>Effective permissions</h2>
                <p>All assigned roles are merged into one additive permission set.</p>
              </div>
            </div>
            <EffectivePermissionsView
              groups={groups}
              user={selectedUser}
              roles={effectiveRoles}
              permissions={effectivePermissions}
              loading={resolving}
            />
          </div>
        </section>
      ) : null}
    </main>
  );
}

async function readError(response: Response): Promise<string> {
  const payload = (await response.json()) as ErrorResponse;
  return payload.message || payload.error || "Request failed.";
}
