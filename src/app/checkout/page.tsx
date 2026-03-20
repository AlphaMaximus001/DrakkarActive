"use client"

import { useState, useEffect } from "react"
import { useCart } from "@/context/cart-context"
import { useAuth } from "@/context/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import Link from "next/link"
import { WhatsAppAuthModal } from "@/components/auth/whatsapp-auth-modal"
import { ChevronDown, ChevronUp, MessageCircle } from "lucide-react"

interface AddressForm {
    name: string
    phone: string
    email: string
    address: string
    city: string
    pincode: string
    state: string
}

export default function CheckoutPage() {
    const { items, subtotal } = useCart()
    const { user } = useAuth()
    const [authOpen, setAuthOpen] = useState(false)
    const [guestMode, setGuestMode] = useState(false)
    const [summaryOpen, setSummaryOpen] = useState(false)
    const [form, setForm] = useState<AddressForm>({
        name: "", phone: "", email: "", address: "", city: "", pincode: "", state: ""
    })

    useEffect(() => {
        if (user?.phone) {
            setForm(prev => ({ ...prev, phone: user.phone }))
        }
    }, [user])

    const handleField = (field: keyof AddressForm) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm(prev => ({ ...prev, [field]: e.target.value }))
    }

    const handlePayment = async () => {
        const res = await fetch("/api/checkout/create-order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: subtotal, items, address: form }),
        })
        const data = await res.json()
        alert(`Payment gateway integration ready — add Razorpay API keys.\nOrder ID: ${data.orderId}`)
    }

    if (items.length === 0) {
        return (
            <main className="min-h-screen pt-24 pb-16">
                <div className="container mx-auto px-4 max-w-2xl text-center py-20">
                    <h1 className="text-3xl font-heading font-black text-secondary mb-4">Your cart is empty</h1>
                    <Button asChild className="bg-[#e8596a] hover:bg-[#d44a5a] text-white rounded-none px-8">
                        <Link href="/products/leggings-with-built-in-innerwear">Shop Now</Link>
                    </Button>
                </div>
            </main>
        )
    }

    return (
        <main className="min-h-screen pt-24 pb-16 bg-gray-50">
            <div className="container mx-auto px-4 max-w-5xl">
                <h1 className="text-3xl font-heading font-black text-secondary mb-8">Checkout</h1>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left: Auth + Address */}
                    <div className="flex-1 space-y-6">
                        {/* WhatsApp Login Prompt */}
                        {!guestMode && !user && (
                            <div className="bg-[#25D366]/10 border border-[#25D366]/30 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                                <MessageCircle className="h-8 w-8 text-[#25D366] shrink-0" />
                                <div className="flex-1">
                                    <p className="font-semibold text-secondary">Login via WhatsApp for order tracking & faster checkout</p>
                                    <p className="text-sm text-muted-foreground">Get real-time updates on your order via WhatsApp</p>
                                </div>
                                <div className="flex gap-2 shrink-0">
                                    <Button className="bg-[#25D366] hover:bg-[#1fba58] text-white text-sm" onClick={() => setAuthOpen(true)}>
                                        Login
                                    </Button>
                                    <Button variant="ghost" className="text-sm" onClick={() => setGuestMode(true)}>
                                        Guest
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* Address Form */}
                        <div className="bg-white rounded-xl p-6 border border-gray-100 space-y-4">
                            <h2 className="font-heading font-bold text-secondary text-lg">Delivery Address</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label htmlFor="name">Full Name *</Label>
                                    <Input id="name" placeholder="Priya Sharma" value={form.name} onChange={handleField("name")} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="phone">Phone *</Label>
                                    <Input id="phone" placeholder="9876543210" value={form.phone} onChange={handleField("phone")} type="tel" />
                                </div>
                                <div className="space-y-1.5 sm:col-span-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" placeholder="priya@email.com" value={form.email} onChange={handleField("email")} type="email" />
                                </div>
                                <div className="space-y-1.5 sm:col-span-2">
                                    <Label htmlFor="address">Address Line 1 *</Label>
                                    <Input id="address" placeholder="Flat / House No, Street, Area" value={form.address} onChange={handleField("address")} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="city">City *</Label>
                                    <Input id="city" placeholder="Mumbai" value={form.city} onChange={handleField("city")} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="pincode">Pincode *</Label>
                                    <Input id="pincode" placeholder="400001" value={form.pincode} onChange={handleField("pincode")} maxLength={6} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="state">State *</Label>
                                    <Input id="state" placeholder="Maharashtra" value={form.state} onChange={handleField("state")} />
                                </div>
                            </div>
                        </div>

                        {/* Payment */}
                        <div className="bg-white rounded-xl p-6 border border-gray-100 space-y-4">
                            <h2 className="font-heading font-bold text-secondary text-lg">Payment</h2>
                            <p className="text-sm text-muted-foreground">Secure payment powered by Razorpay</p>
                            <Button
                                className="w-full bg-[#e8596a] hover:bg-[#d44a5a] text-white font-bold rounded-none py-6 text-lg"
                                onClick={handlePayment}
                            >
                                Pay ₹{subtotal.toLocaleString()} via Razorpay
                            </Button>
                            <p className="text-xs text-center text-muted-foreground">
                                🔒 Secured by Razorpay · UPI, Cards, NetBanking, Wallets accepted
                            </p>
                        </div>
                    </div>

                    {/* Right: Order Summary */}
                    <div className="lg:w-80">
                        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                            <button
                                className="w-full p-4 flex items-center justify-between font-heading font-bold text-secondary"
                                onClick={() => setSummaryOpen(p => !p)}
                            >
                                <span>Order Summary ({items.length})</span>
                                {summaryOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                            </button>
                            <div className={`${summaryOpen ? "block" : "hidden"} lg:block`}>
                                <div className="px-4 pb-4 space-y-3">
                                    {items.map((item) => (
                                        <div key={`${item.id}-${item.color}-${item.size}`} className="flex gap-3">
                                            <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0">
                                                <Image src={item.image} alt={item.title} fill className="object-cover" />
                                                <span className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                                    {item.quantity}
                                                </span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-medium text-secondary line-clamp-2">{item.title}</p>
                                                <p className="text-xs text-muted-foreground">{item.size} · {item.color}</p>
                                            </div>
                                            <p className="text-sm font-bold shrink-0">₹{(item.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                    ))}
                                    <div className="border-t pt-3 space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Subtotal</span>
                                            <span>₹{subtotal.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Shipping</span>
                                            <span className="text-green-600">Free</span>
                                        </div>
                                        <div className="flex justify-between font-bold text-base border-t pt-2">
                                            <span>Total</span>
                                            <span>₹{subtotal.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <WhatsAppAuthModal
                open={authOpen}
                onOpenChange={setAuthOpen}
                onSuccess={() => setGuestMode(true)}
                onSkip={() => setGuestMode(true)}
            />
        </main>
    )
}
