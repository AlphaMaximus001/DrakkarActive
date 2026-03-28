"use client"

import React, { useState } from "react"
import Image from "next/image"

export function BeforeAfterSlider() {
    const [sliderValue, setSliderValue] = useState(0)

    const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSliderValue(Number(e.target.value))
    }

    return (
        <section className="py-24 bg-secondary overflow-hidden">
            <div className="container mx-auto px-4 md:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">
                        See The Difference
                    </p>
                    <h2 className="text-3xl md:text-5xl font-heading font-black text-white tracking-tight uppercase">
                        Before & After
                    </h2>
                    <p className="text-white/70 mt-4 font-light text-lg">
                        Our gear is designed to perform. Slide to see the transformation in compression, fit, and form.
                    </p>
                </div>

                <div className="relative w-full max-w-5xl mx-auto aspect-[4/5] md:aspect-[21/9] overflow-hidden rounded-xl border border-white/10 group select-none">
                    {/* Centered Dynamic Label Pill */}
                    <div className={`absolute top-4 left-1/2 md:top-8 -translate-x-1/2 px-8 py-2 rounded-full border border-white/20 z-50 transition-colors duration-300 pointer-events-none shadow-lg backdrop-blur-md ${sliderValue < 50 ? 'bg-secondary/90' : 'bg-primary/90'}`}>
                        <span className="text-white font-bold uppercase tracking-[0.2em] text-sm text-shadow-sm">
                            {sliderValue < 50 ? "Before" : "After"}
                        </span>
                    </div>

                    {/* After Image (Background) */}
                    <div className="absolute inset-0">
                        <Image
                            src="/drakkar-brand-new.png"
                            alt="After the workout"
                            fill
                            className="object-cover"
                        />
                        {/* After pill moved to center */}
                    </div>

                    {/* Before Image (Foreground with Clip Path: clipping from the left) */}
                    <div 
                        className="absolute inset-0"
                        style={{ clipPath: `inset(0 0 0 ${sliderValue}%)` }}
                    >
                        <Image
                            src="/generic-brand-new.png"
                            alt="Before the workout"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20" /> {/* Subtle overlay for 'before' */}
                        {/* Before pill moved to center */}
                    </div>

                    {/* Slider Input */}
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={sliderValue}
                        onChange={handleSliderChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
                    />

                    {/* Custom Divider Line & Dragger */}
                    <div 
                        className="absolute top-0 bottom-0 w-1 bg-white pointer-events-none z-30 transition-transform duration-75 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                        style={{ left: `${sliderValue}%`, transform: 'translateX(-50%)' }}
                    >
                        {/* Dragger Thumb */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full border-4 border-primary shadow-lg flex items-center justify-center">
                            <div className="flex gap-1">
                                <span className="w-1 h-3 rounded-full bg-primary/40 block"></span>
                                <span className="w-1 h-4 rounded-full bg-primary/80 block"></span>
                                <span className="w-1 h-3 rounded-full bg-primary/40 block"></span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
