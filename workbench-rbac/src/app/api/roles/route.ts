import { NextResponse } from "next/server";

import { createRole, getRoles } from "@/lib/services/role-service";
import type { ErrorResponse, RoleResponse, RolesResponse } from "@/lib/types";

export function GET(): NextResponse<RolesResponse> {
  return NextResponse.json({ roles: getRoles() });
}

export async function POST(request: Request): Promise<NextResponse<RoleResponse | ErrorResponse>> {
  const result = createRole(await readJson(request));

  if (!result.ok) {
    return NextResponse.json({ message: result.error }, { status: result.status });
  }

  return NextResponse.json({ role: result.value }, { status: 201 });
}

async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
