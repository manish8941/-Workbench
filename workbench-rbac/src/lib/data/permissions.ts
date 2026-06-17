import type { Permission, PermissionGroup, PermissionId, ResourceKey } from "@/lib/types";

type PermissionDefinition = {
  resource: ResourceKey;
  label: string;
  actions: Array<{
    action: Permission["action"];
    label: string;
  }>;
};

const permissionDefinitions: PermissionDefinition[] = [
  {
    resource: "projects",
    label: "Projects",
    actions: [
      { action: "view", label: "View" },
      { action: "create", label: "Create" },
      { action: "edit", label: "Edit" },
      { action: "delete", label: "Delete" },
      { action: "archive", label: "Archive" },
    ],
  },
  {
    resource: "tasks",
    label: "Tasks",
    actions: [
      { action: "view", label: "View" },
      { action: "create", label: "Create" },
      { action: "edit", label: "Edit" },
      { action: "delete", label: "Delete" },
      { action: "assign", label: "Assign" },
    ],
  },
  {
    resource: "members",
    label: "Members",
    actions: [
      { action: "view", label: "View" },
      { action: "invite", label: "Invite" },
      { action: "remove", label: "Remove" },
      { action: "update_role", label: "Update role" },
    ],
  },
  {
    resource: "billing",
    label: "Billing",
    actions: [
      { action: "view", label: "View" },
      { action: "update", label: "Update" },
      { action: "download_invoices", label: "Download invoices" },
    ],
  },
  {
    resource: "settings",
    label: "Settings",
    actions: [
      { action: "view", label: "View" },
      { action: "update", label: "Update" },
    ],
  },
];

export const permissionGroups: PermissionGroup[] = permissionDefinitions.map((definition) => ({
  resource: definition.resource,
  label: definition.label,
  permissions: definition.actions.map(({ action, label }) => ({
    id: `${definition.resource}:${action}` as PermissionId,
    resource: definition.resource,
    resourceLabel: definition.label,
    action,
    label,
  })),
}));

export const permissions: Permission[] = permissionGroups.flatMap((group) => group.permissions);

export const permissionIds = permissions.map((permission) => permission.id);

export function isPermissionId(value: unknown): value is PermissionId {
  return typeof value === "string" && permissionIds.includes(value as PermissionId);
}

export function sortPermissionIds(ids: PermissionId[]): PermissionId[] {
  const order = new Map(permissionIds.map((id, index) => [id, index]));
  return [...ids].sort((first, second) => {
    return (order.get(first) ?? Number.MAX_SAFE_INTEGER) - (order.get(second) ?? Number.MAX_SAFE_INTEGER);
  });
}
