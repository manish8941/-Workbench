import { NextResponse } from "next/server";

import { getUsers } from "@/lib/services/user-service";
import type { UsersResponse } from "@/lib/types";

export function GET(): NextResponse<UsersResponse> {
  return NextResponse.json({ users: getUsers() });
}
