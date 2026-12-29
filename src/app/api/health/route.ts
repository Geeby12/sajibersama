import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    app: "SAJIBERSAMA",
    milestone: "M1-UI-Foundation",
    mode: "DEMO",
    status: "ok",
  });
}
