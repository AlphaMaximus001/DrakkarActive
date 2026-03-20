"use client"

import * as React from "react"
import Link from "next/link"
import { BrandLogo } from "@/components/brand-logo"
import { MobileNav } from "@/components/layout/mobile-nav"
import { Search, ShoppingBag, MessageCircle, LogOut } from "lucide-react"
import { useCart } from "@/context/cart-context"
import { Button } from "@/components/ui/button"
import { usePathname, useRouter } from "next/navigation"
import { WhatsAppAuthModal } from "@/components/auth/whatsapp-auth-modal"

export function SiteHeader() {
    const [isScrolled, setIsScrolled] = React.useState(false)
    const [authOpen, setAuthOpen] = React.useState(false)
    const [user, setUser] = React.useState<{ phone: string } | null>(null)
    const { toggleCart, items } = useCart()
    const pathname = usePathname()
    const router = useRouter()
    const isHome = pathname === "/"

    const isDarkText = !isScrolled && !isHome
    const textColor = isDarkText ? "text-secondary" : "text-white"
    const logoVariant = isDarkText ? "dark" : "light"
    const bgClass = isScrolled ? "bg-secondary py-2 shadow-md" : "bg-transparent py-4"

    React.useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 0)
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    React.useEffect(() => {
        try {
            const stored = localStorage.getItem("drakkar-auth")
            if (stored) setUser(JSON.parse(stored))
        } catch {
            // ignore parse errors
        }
    }, [])

    const handleLogout = () => {
        localStorage.removeItem("drakkar-auth")
        setUser(null)
        router.push("/")
    }

    return (
        <>
            <header className="fixed top-0 left-0 w-full z-50 group hover:bg-primary transition-colors duration-300">
                <div className={`w-full transition-all duration-300 ${bgClass} ${textColor}`}>
                    <div className={`container mx-auto px-4 md:px-8 flex h-16 items-center justify-between ${textColor} transition-colors duration-300`}>
                        <div className="flex items-center gap-4">
                            <MobileNav />
                            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                                <Link href="/women" className="hover:text-[#e8596a] transition-colors">
                                    Women
                                </Link>
                                <Link href="/men" className="hover:text-[#e8596a] transition-colors">
                                    Men
                                </Link>
                            </nav>
                        </div>

                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                            <BrandLogo variant={logoVariant} className="h-10 md:h-12 w-auto" />
                        </div>

                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className={`hidden sm:flex hover:text-primary hover:bg-black/5 ${textColor}`}>
                                <Search className="h-5 w-5" />
                                <span className="sr-only">Search</span>
                            </Button>
                            {user ? (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className={`hidden sm:flex items-center gap-1.5 hover:text-[#e8596a] hover:bg-black/5 ${textColor} px-3`}
                                    onClick={handleLogout}
                                    title="Logout"
                                >
                                    <LogOut className="h-4 w-4" />
                                    <span className="text-sm font-medium">Logout</span>
                                </Button>
                            ) : (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className={`hidden sm:flex items-center gap-1.5 hover:text-[#25D366] hover:bg-black/5 ${textColor} px-3`}
                                    onClick={() => setAuthOpen(true)}
                                    title="Login via WhatsApp"
                                >
                                    <MessageCircle className="h-4 w-4" />
                                    <span className="text-sm font-medium">Login</span>
                                </Button>
                            )}
                            <Button variant="ghost" size="icon" className={`relative hover:text-primary hover:bg-black/5 ${textColor}`} onClick={toggleCart}>
                                <ShoppingBag className="h-5 w-5" />
                                {items.length > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-[#e8596a] text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                                        {items.length}
                                    </span>
                                )}
                                <span className="sr-only">Cart</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <WhatsAppAuthModal
                open={authOpen}
                onOpenChange={setAuthOpen}
                onSuccess={(phone) => {
                    const authData = { phone }
                    localStorage.setItem("drakkar-auth", JSON.stringify(authData))
                    setUser(authData)
                    setAuthOpen(false)
                }}
                onSkip={() => {}}
            />
        </>
    )
}
