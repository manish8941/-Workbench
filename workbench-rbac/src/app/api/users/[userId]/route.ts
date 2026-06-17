import { NextResponse } from "next/server";

import { getUser } from "@/lib/services/user-service";
import type { ErrorResponse, UserResponse } from "@/lib/types";

interface RouteContext {
  params: Promise<{
    userId: string;
  }>;
}

export async function GET(_: Request, context: RouteContext): Promise<NextResponse<UserResponse | ErrorResponse>> {
  const { userId } = await context.params;
  const result = getUser(userId);

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json({ user: result.value });
}
