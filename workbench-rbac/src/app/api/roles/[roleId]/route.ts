import { NextResponse } from "next/server";

import { updateRole } from "@/lib/services/role-service";
import type { ErrorResponse, RoleResponse } from "@/lib/types";

interface RouteContext {
  params: Promise<{
    roleId: string;
  }>;
}

export async function PUT(
  request: Request,
  context: RouteContext,
): Promise<NextResponse<RoleResponse | ErrorResponse>> {
  const { roleId } = await context.params;
  const result = updateRole(roleId, await readJson(request));

  if (!result.ok) {
    return NextResponse.json({ message: result.error }, { status: result.status });
  }

  return NextResponse.json({ role: result.value });
}

async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
