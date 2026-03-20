"use client"

import React, { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const products = [
  { title: "Leggings with Built-in Innerwear", price: "₹2,499", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800&auto=format&fit=crop", href: "/products/leggings-with-built-in-innerwear", badge: "Hero Product" },
  { title: "FlexFit Sports Bra", price: "₹1,499", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop", href: "/products/womens-sports-bra", badge: "Best Seller" },
  { title: "CoreLiner Shorts", price: "₹1,299", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop", href: "/collections/coreliner-shorts", badge: "Men's Pick" },
  { title: "Stealth Performance Tee", price: "₹1,499", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop", href: "/products/stealth-tee", badge: "New Drop" },
  { title: "Viking Graphic Hoodie", price: "₹3,499", image: "https://images.unsplash.com/photo-1584466977787-cb6cfbdffc6f?q=80&w=800&auto=format&fit=crop", href: "/products/viking-hoodie", badge: "Limited" },
  { title: "Performance Tank", price: "₹999", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800&auto=format&fit=crop", href: "/products/womens-training-tank", badge: "Bestseller" },
]

export function Product3DCarousel() {
  const count = products.length
  const [active, setActive] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const stopAuto = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
  }

  const startAuto = () => {
    stopAuto()
    intervalRef.current = setInterval(() => {
      setActive(prev => (prev + 1) % count)
    }, 3000)
  }

  useEffect(() => {
    startAuto()
    return stopAuto
  }, [count])

  const prev = () => { stopAuto(); setActive(p => (p - 1 + count) % count); setTimeout(startAuto, 500) }
  const next = () => { stopAuto(); setActive(p => (p + 1) % count); setTimeout(startAuto, 500) }

  const angleStep = 360 / count
  const radius = 280

  return (
    <section className="py-24 bg-secondary overflow-hidden">
      <div className="container mx-auto px-4 text-center mb-12">
        <p className="text-[#e8596a] font-semibold tracking-widest uppercase text-sm mb-3">Our Collection</p>
        <h2 className="text-3xl md:text-5xl font-heading font-black text-white">Featured Products</h2>
      </div>

      <div className="relative flex items-center justify-center" style={{ height: 500 }}>
        <div
          className="relative"
          style={{
            width: 260,
            height: 380,
            perspective: "1200px",
            transformStyle: "preserve-3d",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              position: "relative",
              transformStyle: "preserve-3d",
              transform: `rotateY(${-active * angleStep}deg)`,
              transition: "transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          >
            {products.map((product, i) => {
              const angle = i * angleStep
              const isActive = i === active
              return (
                <div
                  key={product.title}
                  style={{
                    position: "absolute",
                    width: 240,
                    height: 340,
                    left: "50%",
                    top: "50%",
                    marginLeft: -120,
                    marginTop: -170,
                    transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                    transition: "all 0.8s ease",
                    backfaceVisibility: "hidden",
                  }}
                  className={`rounded-xl overflow-hidden border-2 ${isActive ? "border-[#e8596a] shadow-2xl shadow-[#e8596a]/30" : "border-white/10"} cursor-pointer`}
                  onClick={() => { stopAuto(); setActive(i); setTimeout(startAuto, 500) }}
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover"
                      sizes="240px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    {product.badge && (
                      <span className="absolute top-3 left-3 bg-[#e8596a] text-white text-xs font-bold px-2 py-1 rounded">
                        {product.badge}
                      </span>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-white font-heading font-bold text-sm leading-tight">{product.title}</p>
                      <p className="text-[#e8596a] font-bold text-sm mt-1">{product.price}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 mt-8">
        <button onClick={prev} className="w-10 h-10 rounded-full border border-white/30 text-white hover:border-[#e8596a] hover:text-[#e8596a] transition-colors flex items-center justify-center text-lg">‹</button>
        <div className="flex gap-2">
          {products.map((_, i) => (
            <button
              key={i}
              onClick={() => { stopAuto(); setActive(i); setTimeout(startAuto, 500) }}
              className={`h-2 rounded-full transition-all ${i === active ? "bg-[#e8596a] w-6" : "bg-white/30 w-2"}`}
            />
          ))}
        </div>
        <button onClick={next} className="w-10 h-10 rounded-full border border-white/30 text-white hover:border-[#e8596a] hover:text-[#e8596a] transition-colors flex items-center justify-center text-lg">›</button>
      </div>

      <div className="text-center mt-10">
        <Button asChild className="bg-[#e8596a] hover:bg-[#d44a5a] text-white font-bold px-10 py-6 text-base rounded-none">
          <Link href="/women">Shop All Collections</Link>
        </Button>
      </div>
    </section>
  )
}
