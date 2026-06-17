import type { Role, User } from "@/lib/types";
import { permissionIds } from "@/lib/data/permissions";

export const seedRoles: Role[] = [
  {
    id: "role-owner",
    name: "Owner",
    description: "Full administrative access for the workspace lead.",
    permissionIds,
  },
  {
    id: "role-editor",
    name: "Project Editor",
    description: "Can shape projects and tasks but cannot delete records or manage billing.",
    permissionIds: [
      "projects:view",
      "projects:create",
      "projects:edit",
      "projects:archive",
      "tasks:view",
      "tasks:create",
      "tasks:edit",
      "tasks:assign",
      "members:view",
      "settings:view",
    ],
  },
  {
    id: "role-people-ops",
    name: "People Ops",
    description: "Manages member invitations and role updates without project deletion rights.",
    permissionIds: [
      "projects:view",
      "tasks:view",
      "members:view",
      "members:invite",
      "members:remove",
      "members:update_role",
      "settings:view",
    ],
  },
  {
    id: "role-contractor",
    name: "Contractor Viewer",
    description: "Read-only access for external collaborators.",
    permissionIds: ["projects:view", "tasks:view", "members:view"],
  },
];

export const seedUsers: User[] = [
  {
    id: "user-ava",
    name: "Manish Yadav",
    email: "manish@workbench.example",
    roleIds: ["role-owner"],
  },
  {
    id: "user-miles",
    name: "Tejus Wadbudhe",
    email: "tejus@workbench.example",
    roleIds: ["role-editor", "role-people-ops"],
  },
  {
    id: "user-nora",
    name: "Dilisha Khan",
    email: "dilisha@workbench.example",
    roleIds: ["role-contractor"],
  },
  {
    id: "user-lena",
    name: "Jordan Belfort",
    email: "jordan@workbench.example",
    roleIds: [],
  },
];
