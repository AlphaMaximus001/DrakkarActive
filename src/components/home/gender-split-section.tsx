"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export function GenderSplitSection() {
    const [hovered, setHovered] = useState<"men" | "women" | null>(null)

    // Defaut: Women 60% (since women is mostly targeted right now), Men 40%
    // On Hover: 80% / 20% split
    const getWidths = () => {
        if (hovered === "men") return { men: "w-[80%]", women: "w-[20%]" }
        if (hovered === "women") return { men: "w-[20%]", women: "w-[80%]" }
        return { men: "w-[40%]", women: "w-[60%]" }
    }

    const { men, women } = getWidths()

    return (
        <section className="flex flex-col md:flex-row h-[700px] md:h-[800px] w-full 3xl:max-w-[1600px] 3xl:mx-auto bg-black overflow-hidden relative border-y border-white/10">
            {/* Absolute center marker for gym brand feel */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none hidden md:flex flex-col items-center">
                <div className="w-px h-24 bg-gradient-to-b from-transparent via-white to-transparent mb-4 opacity-30" />
                <span className="text-white/80 font-heading font-black tracking-[0.3em] text-sm uppercase px-4 py-2 border border-white/20 backdrop-blur-md bg-black/50">Choose Side</span>
                <div className="w-px h-24 bg-gradient-to-t from-transparent via-white to-transparent mt-4 opacity-30" />
            </div>

            {/* Men */}
            <div 
                className={`relative w-full ${men} h-1/2 md:h-full group overflow-hidden transition-all duration-700 ease-in-out cursor-pointer border-b md:border-b-0 md:border-r border-white/10`}
                onMouseEnter={() => setHovered("men")}
                onMouseLeave={() => setHovered(null)}
            >
                <Image
                    src="https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=1000&auto=format&fit=crop"
                    alt="Men's Training"
                    fill
                    className={`object-cover transition-transform duration-1000 ease-out ${hovered === "men" ? 'scale-110 opacity-100' : 'scale-100 opacity-60'} ${hovered && hovered !== "men" && 'blur-[2px] grayscale'}`}
                />
                {/* Gym brand gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 transition-opacity duration-500 ${hovered === "men" ? 'opacity-80' : 'opacity-100'}`} />
                <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 mb-8 flex flex-col items-center md:items-start transition-transform duration-500 transform">
                    <h2 className={`font-heading font-black uppercase text-white tracking-tighter transition-all duration-500 ${hovered === "men" ? 'text-6xl md:text-8xl' : 'text-5xl md:text-6xl'}`}>
                        Men
                    </h2>
                    <p className={`text-gray-300 mb-6 max-w-sm mt-4 font-medium overflow-hidden transition-all duration-500 ${hovered === "men" ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
                        Engineered for ultimate resilience. Discover gear that pushes your limits.
                    </p>
                    <div className={`transition-all duration-700 ${hovered === "men" ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 md:opacity-100 md:translate-y-0'}`}>
                        <Button asChild size="lg" className="h-14 px-8 bg-white text-black hover:bg-zinc-200 font-bold uppercase tracking-widest rounded-none mt-2 shadow-[0_0_20px_rgba(255,255,255,0.15)]">
                            <Link href="/men">Shop Men</Link>
                        </Button>
                    </div>
                </div>
            </div>

            {/* Women */}
            <div 
                className={`relative w-full ${women} h-1/2 md:h-full group overflow-hidden transition-all duration-700 ease-in-out cursor-pointer`}
                onMouseEnter={() => setHovered("women")}
                onMouseLeave={() => setHovered(null)}
            >
                <Image
                    src="https://images.unsplash.com/photo-1571388072750-31a921b3d900?q=80&w=1325&auto=format&fit=crop"
                    alt="Women's Training"
                    fill
                    className={`object-cover transition-transform duration-1000 ease-out ${hovered === "women" ? 'scale-110 opacity-100' : 'scale-100 opacity-60'} ${hovered && hovered !== "women" && 'blur-[2px] grayscale'}`}
                    style={{ objectPosition: 'center top' }}
                />
                {/* Gym brand gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20 transition-opacity duration-500 ${hovered === "women" ? 'opacity-80' : 'opacity-100'}`} />
                <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 mb-8 flex flex-col items-center md:items-end text-right transition-transform duration-500 transform">
                    <h2 className={`font-heading font-black uppercase text-white tracking-tighter transition-all duration-500 text-center md:text-right ${hovered === "women" ? 'text-6xl md:text-8xl' : 'text-5xl md:text-6xl text-[#e8596a]'}`}>
                        Women
                    </h2>
                    <p className={`text-gray-300 mb-6 max-w-sm mt-4 font-medium overflow-hidden transition-all duration-500 text-center md:text-right ${hovered === "women" ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
                        Pioneering built-in innerwear. Zero layers, zero distractions.
                    </p>
                    <div className={`transition-all duration-700 ${hovered === "women" ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 md:opacity-100 md:translate-y-0'}`}>
                        <Button asChild size="lg" className="h-14 px-8 bg-[#e8596a] text-white hover:bg-[#d44a5a] font-bold uppercase tracking-widest rounded-none mt-2 shadow-[0_0_20px_rgba(232,89,106,0.3)]">
                            <Link href="/women">Shop Women</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
