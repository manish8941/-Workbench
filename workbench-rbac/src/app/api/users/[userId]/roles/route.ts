import { NextResponse } from "next/server";

import { assignRoleToUser, unassignRoleFromUser } from "@/lib/services/user-service";
import type { ErrorResponse, UserResponse } from "@/lib/types";

interface RouteContext {
  params: Promise<{
    userId: string;
  }>;
}

export async function POST(request: Request, context: RouteContext): Promise<NextResponse<UserResponse | ErrorResponse>> {
  const { userId } = await context.params;
  const result = assignRoleToUser(userId, await readJson(request));

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json({ user: result.value });
}

export async function DELETE(
  request: Request,
  context: RouteContext,
): Promise<NextResponse<UserResponse | ErrorResponse>> {
  const { userId } = await context.params;
  const result = unassignRoleFromUser(userId, await readJson(request));

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json({ user: result.value });
}

async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
