import type { Role, User } from "@/lib/types";
import { seedRoles, seedUsers } from "@/lib/data/seed";

interface WorkbenchStore {
  roles: Map<string, Role>;
  users: Map<string, User>;
}

declare global {
  var workbenchRbacStore: WorkbenchStore | undefined;
}

const store = globalThis.workbenchRbacStore ?? createStore();
globalThis.workbenchRbacStore = store;

export function readRoles(): Role[] {
  return Array.from(store.roles.values()).map(copyRole);
}

export function readRole(roleId: string): Role | undefined {
  const role = store.roles.get(roleId);
  return role ? copyRole(role) : undefined;
}

export function writeRole(role: Role): Role {
  store.roles.set(role.id, copyRole(role));
  return copyRole(role);
}

export function readUsers(): User[] {
  return Array.from(store.users.values()).map(copyUser);
}

export function readUser(userId: string): User | undefined {
  const user = store.users.get(userId);
  return user ? copyUser(user) : undefined;
}

export function writeUser(user: User): User {
  store.users.set(user.id, copyUser(user));
  return copyUser(user);
}

function createStore(): WorkbenchStore {
  return {
    roles: new Map<string, Role>(seedRoles.map((role) => [role.id, copyRole(role)])),
    users: new Map<string, User>(seedUsers.map((user) => [user.id, copyUser(user)])),
  };
}

function copyRole(role: Role): Role {
  return { ...role, permissionIds: [...role.permissionIds] };
}

function copyUser(user: User): User {
  return { ...user, roleIds: [...user.roleIds] };
}
