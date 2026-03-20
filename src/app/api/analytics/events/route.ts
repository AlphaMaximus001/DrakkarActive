import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const event = await req.json();
  console.log("[Analytics Event]", event);
  return NextResponse.json({ success: true });
}

export async function GET() {
  const demoData = {
    funnel: [
      { stage: "Instagram Clicks", count: 10000 },
      { stage: "Page Views", count: 8500 },
      { stage: "Story Read (≥50%)", count: 5100 },
      { stage: "Product Viewed", count: 3200 },
      { stage: "Add to Cart", count: 960 },
      { stage: "Checkout Started", count: 580 },
      { stage: "Purchased", count: 290 },
    ]
  };
  return NextResponse.json(demoData);
}
