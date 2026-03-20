import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { phone } = await req.json();
  if (!phone || !/^[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json({ error: "Invalid phone number" }, { status: 400 });
  }
  console.log(`[OTP] Sending OTP to ${phone}`);
  return NextResponse.json({ success: true, message: "OTP sent to WhatsApp" });
}
