"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2000&auto=format&fit=crop",
    theme: "bg-black/60",
    caption: "Performance Activewear · Women & Men",
    headline: "Move Without Limits",
    body: "From our hero product — leggings with built-in innerwear — to sports bras, training tanks & performance shorts. Everything you need to train harder.",
    cta1: { text: "Shop Women's", link: "/women" },
    cta2: { text: "Shop Men's", link: "/men" },
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=2000&auto=format&fit=crop",
    theme: "bg-neutral-900/50",
    caption: "The Stealth Collection",
    headline: "Engineered For Focus",
    body: "Zero distractions. Seamless construction and high-compression fabrics designed to lock you in while you perform.",
    cta1: { text: "Discover Stealth", link: "/collections/stealth" },
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2000&auto=format&fit=crop",
    theme: "bg-slate-900/40",
    caption: "New Arrival",
    headline: "Drakkar Outerwear",
    body: "Beat the elements. Our brand new line of lightweight, insulated jackets keeps the cold out and the heat in.",
    cta1: { text: "Shop Outerwear", link: "/collections/outerwear" },
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2000&auto=format&fit=crop",
    theme: "bg-stone-900/60",
    caption: "Brand Essentials",
    headline: "Strength Woven In.",
    body: "The core basics that built our legacy. Redefined activewear essentials for your everyday sweat sessions.",
    cta1: { text: "Shop Essentials", link: "/collections/essentials" },
  }
]

export function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [isFadingOut, setIsFadingOut] = useState(false)

  // Auto-slide logic coordinated with text fadeout
  useEffect(() => {
    const timer = setInterval(() => {
      // Fast fade out down
      setIsFadingOut(true)

      // Change slide & Trigger fade in rapidly
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length)
        setIsFadingOut(false)
      }, 300) 
      
    }, 2500) // Much faster cycle per user request (reduced from 6000)
    
    return () => clearInterval(timer)
  }, [current])

  const slide = slides[current]

  // Re-timed the fade up to be much faster to accommodate the fast cycle loop
  const getTextStyle = (baseDelay: string) => {
    if (isFadingOut) {
      return "opacity-0 translate-y-4 duration-200 delay-0 transition-all ease-in"
    }
    return `opacity-100 translate-y-0 duration-500 ${baseDelay} transition-all ease-out`
  }

  return (
    // Increased height to h-screen to make it generally bigger per user request
    <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Images Layer */}
      {slides.map((s, index) => {
        const isActive = index === current
        return (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Color Theme Overlays */}
            <div className={`absolute inset-0 z-10 ${s.theme} mix-blend-multiply transition-colors`} />
            <div className={`absolute inset-0 z-10 bg-gradient-to-t from-black/60 via-transparent to-black/20`} />
            
            {/* Ken Burns Zoom Effect: Faster scaling but maintains the zoom-out flow */}
            <div
              className={`relative w-full h-full transform ease-out ${
                isActive 
                  ? "scale-100 duration-[4000ms] transition-transform" 
                  : "scale-110 duration-[1000ms] transition-transform"
              }`}
            >
              <Image
                src={s.image}
                alt={s.headline}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="100vw"
              />
            </div>
          </div>
        )
      })}

      {/* Content Layer */}
      <div className="relative z-20 flex flex-col items-center text-center px-4 w-full">
        <div className="flex flex-col items-center gap-5 max-w-4xl w-full">
          <p className={`text-primary font-semibold tracking-[0.2em] uppercase text-xs sm:text-sm transform ${getTextStyle("delay-[100ms]")}`}>
            {slide.caption}
          </p>
          <h1 className={`text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-black text-white tracking-tight drop-shadow-2xl uppercase leading-[1.05] transform ${getTextStyle("delay-[200ms]")}`}>
            {slide.headline}
          </h1>
          <p className={`text-lg md:text-xl text-gray-200/90 max-w-2xl font-light drop-shadow-md transform ${getTextStyle("delay-[300ms]")}`}>
            {slide.body}
          </p>

          <div className={`flex flex-col sm:flex-row gap-4 mt-8 transform ${getTextStyle("delay-[400ms]")}`}>
            {slide.cta1 && (
              <Button asChild size="lg" className="bg-primary hover:bg-white hover:text-black text-white px-10 py-6 text-sm tracking-widest uppercase rounded-none transition-colors border border-primary hover:border-white">
                <Link href={slide.cta1.link}>{slide.cta1.text}</Link>
              </Button>
            )}
            {slide.cta2 && (
              <Button asChild size="lg" className="bg-transparent hover:bg-white text-white hover:text-black px-10 py-6 text-sm tracking-widest uppercase rounded-none backdrop-blur-sm transition-colors border border-white/50 hover:border-white">
                <Link href={slide.cta2.link}>{slide.cta2.text}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
