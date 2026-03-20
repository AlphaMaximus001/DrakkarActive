"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface User {
    phone: string
}

interface AuthContextType {
    user: User | null
    login: (phone: string) => void
    logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const router = useRouter()

    useEffect(() => {
        try {
            const stored = localStorage.getItem("drakkar-auth")
            if (stored) {
                setUser(JSON.parse(stored))
            }
        } catch (error) {
            console.error("Failed to parse auth state:", error)
        }

        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === "drakkar-auth") {
                if (e.newValue) {
                    setUser(JSON.parse(e.newValue))
                } else {
                    setUser(null)
                }
            }
        }

        window.addEventListener("storage", handleStorageChange)
        return () => window.removeEventListener("storage", handleStorageChange)
    }, [])

    const login = (phone: string) => {
        const authData = { phone }
        localStorage.setItem("drakkar-auth", JSON.stringify(authData))
        setUser(authData)
    }

    const logout = () => {
        localStorage.removeItem("drakkar-auth")
        setUser(null)
        router.push("/")
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}
