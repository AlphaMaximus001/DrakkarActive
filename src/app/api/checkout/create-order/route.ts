import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const order = await req.json();
  const orderId = `ORD-${Date.now()}`;
  console.log("[Order Created]", { orderId, ...order });
  return NextResponse.json({ 
    success: true, 
    orderId,
    razorpayOrderId: `rzp_${orderId}`,
    amount: order.amount 
  });
}
