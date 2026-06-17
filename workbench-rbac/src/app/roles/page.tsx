"use client";

import { PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { RoleForm } from "@/components/RoleForm";
import { RoleList } from "@/components/RoleList";
import type { ErrorResponse, PermissionGroup, PermissionsResponse, Role, RoleInput, RoleResponse, RolesResponse } from "@/lib/types";

export default function RolesPage() {
  const [groups, setGroups] = useState<PermissionGroup[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    async function loadRolesWorkspace() {
      try {
        setLoading(true);
        const [permissionsResponse, rolesResponse] = await Promise.all([fetch("/api/permissions"), fetch("/api/roles")]);
        if (!permissionsResponse.ok || !rolesResponse.ok) {
          throw new Error("Could not load role configuration.");
        }

        const permissionsPayload = (await permissionsResponse.json()) as PermissionsResponse;
        const rolesPayload = (await rolesResponse.json()) as RolesResponse;
        setGroups(permissionsPayload.groups);
        setRoles(rolesPayload.roles);
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : "Could not load role configuration.");
      } finally {
        setLoading(false);
      }
    }

    void loadRolesWorkspace();
  }, []);

  async function saveRole(input: RoleInput) {
    setSaving(true);
    setError("");
    setNotice("");

    try {
      const response = await fetch(editingRole ? `/api/roles/${editingRole.id}` : "/api/roles", {
        method: editingRole ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      if (!response.ok) {
        throw new Error(await readError(response));
      }

      const payload = (await response.json()) as RoleResponse;
      setRoles((current) => {
        if (editingRole) {
          return current.map((role) => (role.id === payload.role.id ? payload.role : role));
        }

        return [...current, payload.role];
      });
      setEditingRole(null);
      setNotice(editingRole ? "Role updated." : "Role created.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save role.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="page-shell">
      <section className="panel-header">
        <div>
          <p className="eyebrow">Roles</p>
          <h1>Build permission sets from the Workbench matrix.</h1>
          <p className="intro">Create custom roles or refine the seeded defaults without changing the fixed permission catalog.</p>
        </div>
      </section>

      {loading ? <div className="empty">Loading roles...</div> : null}
      {error ? <div className="alert">{error}</div> : null}
      {notice ? <div className="notice">{notice}</div> : null}

      {!loading ? (
        <section className="workspace-grid">
          <div className="panel">
            <div className="panel-header">
              <div>
                <h2>Existing roles</h2>
                <p>{roles.length} roles available</p>
              </div>
              <button className="ghost-button" type="button" onClick={() => setEditingRole(null)}>
                <PlusCircle size={16} />
                New
              </button>
            </div>
            <RoleList roles={roles} activeRoleId={editingRole?.id ?? null} onEdit={setEditingRole} />
          </div>

          <div className="panel">
            <div className="panel-header">
              <div>
                <h2>{editingRole ? `Edit ${editingRole.name}` : "Create role"}</h2>
                <p>Pick one or more permissions. Duplicate grants collapse when user access is resolved.</p>
              </div>
            </div>
            <RoleForm
              groups={groups}
              role={editingRole}
              saving={saving}
              onCancelEdit={() => setEditingRole(null)}
              onSubmit={saveRole}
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
