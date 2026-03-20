"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const FUNNEL_DATA = [
    { stage: "Instagram Clicks", count: 10000 },
    { stage: "Page Views", count: 8500 },
    { stage: "Story Read (≥50%)", count: 5100 },
    { stage: "Product Viewed", count: 3200 },
    { stage: "Add to Cart", count: 960 },
    { stage: "Checkout Started", count: 580 },
    { stage: "Purchased", count: 290 },
]

const DEMO_ORDERS = [
    { orderId: "ORD-001", date: "2024-01-15", customer: "Priya S.", product: "Leggings (M)", qty: 1, amount: 2499, status: "Paid", city: "Mumbai" },
    { orderId: "ORD-002", date: "2024-01-15", customer: "Ananya K.", product: "Leggings (S)", qty: 2, amount: 4998, status: "Paid", city: "Delhi" },
    { orderId: "ORD-003", date: "2024-01-14", customer: "Meera R.", product: "Leggings (L)", qty: 1, amount: 2499, status: "Paid", city: "Bangalore" },
    { orderId: "ORD-004", date: "2024-01-14", customer: "Kavitha N.", product: "Leggings (XS)", qty: 1, amount: 2499, status: "Pending", city: "Chennai" },
    { orderId: "ORD-005", date: "2024-01-13", customer: "Divya M.", product: "Leggings (M)", qty: 3, amount: 7497, status: "Paid", city: "Hyderabad" },
]

const TRAFFIC_SOURCES = [
    { source: "Instagram", visits: 5200, conversion: "3.8%" },
    { source: "Direct", visits: 1800, conversion: "4.2%" },
    { source: "Google", visits: 1200, conversion: "2.9%" },
    { source: "WhatsApp", visits: 300, conversion: "6.1%" },
]

const METRICS = [
    { label: "Total Visitors", value: "8,500" },
    { label: "Story Engagement", value: "60%" },
    { label: "Add-to-Cart Rate", value: "11.3%" },
    { label: "Conversion Rate", value: "3.4%" },
    { label: "Total Revenue", value: "₹2,84,388" },
    { label: "Avg Order Value", value: "₹2,499" },
]

const DATE_FILTERS = ["Today", "7 Days", "30 Days", "All Time"]

export default function AdminPage() {
    const [authed, setAuthed] = useState(false)
    const [phone, setPhone] = useState("")
    const [otpSent, setOtpSent] = useState(false)
    const [otp, setOtp] = useState("")
    const [error, setError] = useState("")
    const [activeFilter, setActiveFilter] = useState("7 Days")

    useEffect(() => {
        if (typeof window !== "undefined" && localStorage.getItem("admin-authed") === "true") {
            setAuthed(true)
        }
    }, [])

    const handleSendOTP = () => {
        if (!/^[6-9]\d{9}$/.test(phone)) {
            setError("Enter a valid 10-digit number")
            return
        }
        setError("")
        setOtpSent(true)
    }

    const handleVerifyOTP = () => {
        if (otp === "123456") {
            localStorage.setItem("admin-authed", "true")
            setAuthed(true)
        } else {
            setError("Invalid OTP. Use 123456 for demo.")
        }
    }

    const handleLogout = () => {
        localStorage.removeItem("admin-authed")
        setAuthed(false)
    }

    if (!authed) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 w-full max-w-sm space-y-4">
                    <h1 className="text-2xl font-heading font-black text-secondary text-center">Admin Login</h1>
                    <p className="text-sm text-center text-muted-foreground">Drakkar Active Dashboard</p>
                    {!otpSent ? (
                        <>
                            <div className="space-y-1.5">
                                <Label htmlFor="admin-phone">Phone Number</Label>
                                <Input
                                    id="admin-phone"
                                    placeholder="10-digit number"
                                    value={phone}
                                    onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                                />
                            </div>
                            {error && <p className="text-sm text-red-500">{error}</p>}
                            <Button className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold" onClick={handleSendOTP}>
                                Send OTP
                            </Button>
                        </>
                    ) : (
                        <>
                            <div className="space-y-1.5">
                                <Label htmlFor="admin-otp">OTP</Label>
                                <Input
                                    id="admin-otp"
                                    placeholder="6-digit OTP (demo: 123456)"
                                    value={otp}
                                    onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                                    className="text-center tracking-widest text-xl"
                                />
                            </div>
                            {error && <p className="text-sm text-red-500">{error}</p>}
                            <Button className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold" onClick={handleVerifyOTP}>
                                Verify OTP
                            </Button>
                            <button className="text-sm text-muted-foreground hover:underline w-full text-center" onClick={() => setOtpSent(false)}>
                                Change number
                            </button>
                        </>
                    )}
                </div>
            </main>
        )
    }

    const maxFunnel = FUNNEL_DATA[0].count

    return (
        <main className="min-h-screen bg-gray-50 pt-16">
            <div className="bg-secondary text-white px-6 py-4 flex items-center justify-between">
                <h1 className="font-heading font-black text-xl">Drakkar Active · Admin</h1>
                <Button variant="ghost" className="text-white hover:text-gray-300 text-sm" onClick={handleLogout}>Logout</Button>
            </div>

            <div className="container mx-auto px-4 py-8 space-y-8">
                {/* Date Filter */}
                <div className="flex gap-2 flex-wrap">
                    {DATE_FILTERS.map(f => (
                        <button
                            key={f}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                activeFilter === f ? "bg-secondary text-white" : "bg-white text-secondary border border-gray-200 hover:bg-gray-50"
                            }`}
                            onClick={() => setActiveFilter(f)}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {METRICS.map(({ label, value }) => (
                        <div key={label} className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                            <p className="text-2xl font-heading font-black text-secondary">{value}</p>
                            <p className="text-xs text-muted-foreground mt-1">{label}</p>
                        </div>
                    ))}
                </div>

                {/* Funnel */}
                <div className="bg-white rounded-xl border border-gray-100 p-6">
                    <h2 className="font-heading font-bold text-secondary text-lg mb-6">Conversion Funnel</h2>
                    <div className="space-y-3">
                        {FUNNEL_DATA.map(({ stage, count }, i) => {
                            const width = Math.round((count / maxFunnel) * 100)
                            const colors = ["bg-primary", "bg-primary/90", "bg-primary/80", "bg-primary/70", "bg-[#e8596a]/80", "bg-[#e8596a]/90", "bg-[#e8596a]"]
                            return (
                                <div key={stage}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-secondary font-medium">{stage}</span>
                                        <span className="text-muted-foreground font-bold">{count.toLocaleString()}</span>
                                    </div>
                                    <div className="h-8 bg-gray-100 rounded-lg overflow-hidden">
                                        <div
                                            className={`h-full ${colors[i]} rounded-lg flex items-center px-3 transition-all`}
                                            style={{ width: `${width}%` }}
                                        >
                                            <span className="text-white text-xs font-bold">{width}%</span>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Traffic Sources */}
                    <div className="bg-white rounded-xl border border-gray-100 p-6">
                        <h2 className="font-heading font-bold text-secondary text-lg mb-4">Traffic Sources</h2>
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b text-muted-foreground">
                                    <th className="text-left pb-2 font-medium">Source</th>
                                    <th className="text-right pb-2 font-medium">Visits</th>
                                    <th className="text-right pb-2 font-medium">Conv.</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {TRAFFIC_SOURCES.map(({ source, visits, conversion }) => (
                                    <tr key={source}>
                                        <td className="py-3 font-medium text-secondary">{source}</td>
                                        <td className="py-3 text-right">{visits.toLocaleString()}</td>
                                        <td className="py-3 text-right text-green-600 font-bold">{conversion}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Orders */}
                    <div className="bg-white rounded-xl border border-gray-100 p-6">
                        <h2 className="font-heading font-bold text-secondary text-lg mb-4">Recent Orders</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b text-muted-foreground">
                                        <th className="text-left pb-2 font-medium">Order</th>
                                        <th className="text-left pb-2 font-medium">Customer</th>
                                        <th className="text-right pb-2 font-medium">Amount</th>
                                        <th className="text-right pb-2 font-medium">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {DEMO_ORDERS.map(({ orderId, customer, amount, status }) => (
                                        <tr key={orderId}>
                                            <td className="py-2 font-mono text-xs text-muted-foreground">{orderId}</td>
                                            <td className="py-2 font-medium text-secondary">{customer}</td>
                                            <td className="py-2 text-right">₹{amount.toLocaleString()}</td>
                                            <td className="py-2 text-right">
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                                                    status === "Paid" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                                                }`}>
                                                    {status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
