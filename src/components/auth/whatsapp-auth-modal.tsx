"use client"

import { useState, useEffect } from "react"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface WhatsAppAuthModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onSuccess?: (phone: string) => void
    onSkip?: () => void
}

export function WhatsAppAuthModal({ open, onOpenChange, onSuccess, onSkip }: WhatsAppAuthModalProps) {
    const [step, setStep] = useState<"phone" | "otp">("phone")
    const [phone, setPhone] = useState("")
    const [otp, setOtp] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [resendTimer, setResendTimer] = useState(0)

    useEffect(() => {
        if (!open) {
            setStep("phone")
            setPhone("")
            setOtp("")
            setError("")
            setResendTimer(0)
        }
    }, [open])

    useEffect(() => {
        if (resendTimer > 0) {
            const t = setTimeout(() => setResendTimer(r => r - 1), 1000)
            return () => clearTimeout(t)
        }
    }, [resendTimer])

    const handleSendOTP = async () => {
        setError("")
        if (!/^[6-9]\d{9}$/.test(phone)) {
            setError("Please enter a valid 10-digit Indian mobile number")
            return
        }
        setLoading(true)
        try {
            const res = await fetch("/api/auth/otp-send", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ phone }),
            })
            const data = await res.json()
            if (res.ok) {
                setStep("otp")
                setResendTimer(30)
            } else {
                setError(data.error || "Failed to send OTP")
            }
        } catch {
            setError("Network error. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    const handleVerifyOTP = async () => {
        setError("")
        if (otp.length !== 6) {
            setError("Please enter a 6-digit OTP")
            return
        }
        setLoading(true)
        try {
            const res = await fetch("/api/auth/otp-verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ phone, otp }),
            })
            const data = await res.json()
            if (res.ok) {
                onSuccess?.(phone)
                onOpenChange(false)
            } else {
                setError(data.error || "Invalid OTP")
            }
        } catch {
            setError("Network error. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle className="text-center font-heading">
                        {step === "phone" ? "Login via WhatsApp" : "Verify OTP"}
                    </DialogTitle>
                    <DialogDescription className="text-center">
                        {step === "phone"
                            ? "Get order tracking & faster checkout"
                            : `Enter the 6-digit OTP sent to +91 ${phone}`}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 mt-2">
                    {step === "phone" ? (
                        <>
                            <div className="space-y-1.5">
                                <Label htmlFor="phone">Mobile Number</Label>
                                <div className="flex">
                                    <span className="flex items-center px-3 bg-muted border border-r-0 border-input rounded-l-md text-sm text-muted-foreground">
                                        +91
                                    </span>
                                    <Input
                                        id="phone"
                                        className="rounded-l-none"
                                        placeholder="10-digit number"
                                        value={phone}
                                        onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                                        maxLength={10}
                                        type="tel"
                                    />
                                </div>
                            </div>
                            {error && <p className="text-sm text-red-500">{error}</p>}
                            <Button
                                className="w-full bg-[#25D366] hover:bg-[#1fba58] text-white font-bold"
                                onClick={handleSendOTP}
                                disabled={loading}
                            >
                                {loading ? "Sending..." : "Send OTP via WhatsApp"}
                            </Button>
                            <Button variant="ghost" className="w-full" onClick={() => { onSkip?.(); onOpenChange(false) }}>
                                Continue as Guest
                            </Button>
                        </>
                    ) : (
                        <>
                            <div className="space-y-1.5">
                                <Label htmlFor="otp">OTP</Label>
                                <Input
                                    id="otp"
                                    placeholder="6-digit OTP"
                                    value={otp}
                                    onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                                    maxLength={6}
                                    type="tel"
                                    className="text-center text-xl tracking-widest"
                                />
                                <p className="text-xs text-muted-foreground">Demo: use OTP <strong>123456</strong></p>
                            </div>
                            {error && <p className="text-sm text-red-500">{error}</p>}
                            <Button
                                className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold"
                                onClick={handleVerifyOTP}
                                disabled={loading}
                            >
                                {loading ? "Verifying..." : "Verify OTP"}
                            </Button>
                            <div className="flex items-center justify-between text-sm">
                                <button
                                    className="text-[#e8596a] hover:underline disabled:opacity-50 disabled:no-underline"
                                    disabled={resendTimer > 0}
                                    onClick={handleSendOTP}
                                >
                                    {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : "Resend OTP"}
                                </button>
                                <button className="text-muted-foreground hover:underline" onClick={() => setStep("phone")}>
                                    Change number
                                </button>
                            </div>
                            <Button variant="ghost" className="w-full" onClick={() => { onSkip?.(); onOpenChange(false) }}>
                                Continue as Guest
                            </Button>
                        </>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}
