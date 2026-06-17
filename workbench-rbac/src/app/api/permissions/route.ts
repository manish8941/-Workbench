import { NextResponse } from "next/server";

import { permissionGroups } from "@/lib/data/permissions";
import type { PermissionsResponse } from "@/lib/types";

export function GET(): NextResponse<PermissionsResponse> {
  return NextResponse.json({ groups: permissionGroups });
}
