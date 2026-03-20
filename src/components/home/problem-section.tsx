"use client"

import { useEffect, useRef, useState, type ComponentType } from "react"
import { AlertTriangle, Shirt, Droplets, RefreshCw, Layers, Zap } from "lucide-react"

const problems = [
    {
        icon: AlertTriangle,
        title: "Visible Panty Lines (VPL)",
        description: "Panty lines show through leggings, affecting your clean look and confidence.",
    },
    {
        icon: Layers,
        title: "Discomfort from Layering",
        description: "Separate underwear under tight leggings causes bunching, friction, and discomfort during workouts.",
    },
    {
        icon: Droplets,
        title: "Sweat & Hygiene Issues",
        description: "Standard innerwear traps sweat, leading to discomfort and hygiene concerns.",
    },
    {
        icon: RefreshCw,
        title: "Constant Adjustments",
        description: "Both leggings and underwear shift during squats, running, or yoga — requiring constant readjustment.",
    },
    {
        icon: Shirt,
        title: "Fabric Compatibility",
        description: "Underwear fabric doesn't match performance fabric, affecting breathability and stretch.",
    },
    {
        icon: Zap,
        title: "Movement Disruption",
        description: "Every adjustment breaks your workout flow and concentration.",
    },
]

function ProblemCard({ icon: Icon, title, description, index }: {
    icon: ComponentType<{ className?: string }>
    title: string
    description: string
    index: number
}) {
    const ref = useRef<HTMLDivElement>(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => setVisible(true), index * 100)
                    observer.disconnect()
                }
            },
            { threshold: 0.15 }
        )
        if (ref.current) observer.observe(ref.current)
        return () => observer.disconnect()
    }, [index])

    return (
        <div
            ref={ref}
            className={`bg-white rounded-xl p-6 shadow-sm border border-gray-100 transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
            <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center mb-4">
                <Icon className="h-6 w-6 text-[#e8596a]" />
            </div>
            <h3 className="font-heading font-bold text-secondary text-base mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
    )
}

export function ProblemSection() {
    return (
        <section id="story" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <p className="text-[#e8596a] font-semibold tracking-widest uppercase text-sm mb-3">Sound Familiar?</p>
                    <h2 className="text-3xl md:text-4xl font-heading font-black text-secondary mb-4">
                        We know. You've been dealing with this forever.
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto">
                        Every woman who works out has faced these problems. Until now.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {problems.map((problem, index) => (
                        <ProblemCard key={problem.title} {...problem} index={index} />
                    ))}
                </div>
            </div>
        </section>
    )
}
