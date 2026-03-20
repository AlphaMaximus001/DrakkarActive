import { NextResponse } from "next/server";

export async function GET() {
  const demoOrders = [
    { orderId: "ORD-001", date: "2024-01-15", customer: "Priya S.", product: "Leggings (M)", qty: 1, amount: 2499, status: "Paid", city: "Mumbai" },
    { orderId: "ORD-002", date: "2024-01-15", customer: "Ananya K.", product: "Leggings (S)", qty: 2, amount: 4998, status: "Paid", city: "Delhi" },
    { orderId: "ORD-003", date: "2024-01-14", customer: "Meera R.", product: "Leggings (L)", qty: 1, amount: 2499, status: "Paid", city: "Bangalore" },
    { orderId: "ORD-004", date: "2024-01-14", customer: "Kavitha N.", product: "Leggings (XS)", qty: 1, amount: 2499, status: "Pending", city: "Chennai" },
    { orderId: "ORD-005", date: "2024-01-13", customer: "Divya M.", product: "Leggings (M)", qty: 3, amount: 7497, status: "Paid", city: "Hyderabad" },
  ];
  return NextResponse.json({ orders: demoOrders });
}
