"use client"

import { useCart } from "@/context/cart-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2, Tag } from "lucide-react"
import { useState } from "react"

export default function CartPage() {
    const { items, removeItem, updateQuantity, subtotal } = useCart()
    const [coupon, setCoupon] = useState("")

    if (items.length === 0) {
        return (
            <main className="min-h-screen pt-24 pb-16">
                <div className="container mx-auto px-4 max-w-2xl text-center py-20">
                    <h1 className="text-3xl font-heading font-black text-secondary mb-4">Your Cart is Empty</h1>
                    <p className="text-muted-foreground mb-8">Looks like you haven&apos;t added anything yet.</p>
                    <Button asChild className="bg-primary hover:bg-primary/90 text-white rounded-none px-8">
                        <Link href="/products/leggings-with-built-in-innerwear">Shop Now</Link>
                    </Button>
                </div>
            </main>
        )
    }

    return (
        <main className="min-h-screen pt-24 pb-16 bg-gray-50">
            <div className="container mx-auto px-4 max-w-5xl">
                <h1 className="text-3xl font-heading font-black text-secondary mb-8">Your Cart</h1>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Items */}
                    <div className="flex-1 space-y-4">
                        {items.map((item) => (
                            <div key={`${item.id}-${item.color}-${item.size}`} className="bg-white rounded-xl p-4 flex gap-4 border border-gray-100">
                                <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                                    <Image src={item.image} alt={item.title} fill className="object-cover" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-secondary text-sm line-clamp-2">{item.title}</h3>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {item.color} · Size {item.size}
                                    </p>
                                    <p className="font-bold text-secondary mt-1">₹{item.price.toLocaleString()}</p>
                                </div>
                                <div className="flex flex-col items-end justify-between">
                                    <button
                                        onClick={() => removeItem(item.id, item.color, item.size)}
                                        className="text-muted-foreground hover:text-destructive transition-colors"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                    <div className="flex items-center gap-2 border border-gray-200 rounded-lg">
                                        <button
                                            className="p-1.5 hover:bg-gray-100 rounded-l-lg"
                                            onClick={() => updateQuantity(item.id, item.color, item.size, item.quantity - 1)}
                                        >
                                            <Minus className="h-3 w-3" />
                                        </button>
                                        <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                                        <button
                                            className="p-1.5 hover:bg-gray-100 rounded-r-lg"
                                            onClick={() => updateQuantity(item.id, item.color, item.size, item.quantity + 1)}
                                        >
                                            <Plus className="h-3 w-3" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Coupon */}
                        <div className="bg-white rounded-xl p-4 border border-gray-100">
                            <div className="flex gap-2">
                                <div className="flex items-center gap-2 flex-1 border border-gray-200 rounded-lg px-3">
                                    <Tag className="h-4 w-4 text-muted-foreground shrink-0" />
                                    <Input
                                        placeholder="Enter coupon code"
                                        value={coupon}
                                        onChange={e => setCoupon(e.target.value.toUpperCase())}
                                        className="border-0 shadow-none focus-visible:ring-0 px-0"
                                    />
                                </div>
                                <Button variant="outline" className="rounded-lg border-secondary text-secondary">Apply</Button>
                            </div>
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="lg:w-80 space-y-4">
                        <div className="bg-white rounded-xl p-6 border border-gray-100 space-y-4">
                            <h2 className="font-heading font-bold text-secondary text-lg">Order Summary</h2>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Subtotal ({items.length} item{items.length > 1 ? "s" : ""})</span>
                                    <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Shipping</span>
                                    <span className="text-primary font-medium">Free</span>
                                </div>
                                <div className="border-t pt-2 flex justify-between font-bold text-base">
                                    <span>Total</span>
                                    <span>₹{subtotal.toLocaleString()}</span>
                                </div>
                            </div>
                            <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-none py-5">
                                <Link href="/checkout">Proceed to Checkout →</Link>
                            </Button>
                            <Button asChild variant="ghost" className="w-full text-muted-foreground">
                                <Link href="/products/leggings-with-built-in-innerwear">← Continue Shopping</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
