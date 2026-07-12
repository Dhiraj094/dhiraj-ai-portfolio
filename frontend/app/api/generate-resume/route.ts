// Deprecated. The Resume Generator was removed by request.
// Safe to delete this file and its parent folder.
import { NextResponse } from "next/server";
export const runtime = "edge";
export async function POST() {
  return NextResponse.json({ error: "removed" }, { status: 410 });
}
