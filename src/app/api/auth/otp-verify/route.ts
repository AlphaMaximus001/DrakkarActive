import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { phone, otp } = await req.json();
  if (!phone || !otp) {
    return NextResponse.json({ error: "Phone and OTP required" }, { status: 400 });
  }
  if (otp === "123456") {
    return NextResponse.json({ success: true, token: "demo-session-token" });
  }
  return NextResponse.json({ error: "Invalid OTP" }, { status: 401 });
}
