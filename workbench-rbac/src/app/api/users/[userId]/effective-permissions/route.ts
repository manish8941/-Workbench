import { NextResponse } from "next/server";

import { resolveEffectivePermissions } from "@/lib/services/permission-resolver";
import type { EffectivePermissionsResponse, ErrorResponse } from "@/lib/types";

interface RouteContext {
  params: Promise<{
    userId: string;
  }>;
}

export async function GET(
  _: Request,
  context: RouteContext,
): Promise<NextResponse<EffectivePermissionsResponse | ErrorResponse>> {
  const { userId } = await context.params;
  const result = resolveEffectivePermissions(userId);

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json(result.value);
}
