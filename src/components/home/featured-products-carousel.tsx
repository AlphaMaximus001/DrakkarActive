"use client"

import React, { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import useEmblaCarousel from "embla-carousel-react"
import AutoScroll from "embla-carousel-auto-scroll"
import { ArrowLeft, ArrowRight } from "lucide-react"

const products = [
  { title: "Leggings with Built-in Innerwear", price: "₹2,499", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800&auto=format&fit=crop", href: "/products/leggings-with-built-in-innerwear", badge: "Hero Product" },
  { title: "FlexFit Sports Bra", price: "₹1,499", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop", href: "/products/womens-sports-bra", badge: "Best Seller" },
  { title: "CoreLiner Shorts", price: "₹1,299", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop", href: "/collections/coreliner-shorts", badge: "Men's Pick" },
  { title: "Stealth Performance Tee", price: "₹1,499", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop", href: "/products/stealth-tee", badge: "New Drop" },
  { title: "Viking Graphic Hoodie", price: "₹3,499", image: "https://images.unsplash.com/photo-1584466977787-cb6cfbdffc6f?q=80&w=800&auto=format&fit=crop", href: "/products/viking-hoodie", badge: "Limited" },
  { title: "Performance Tank", price: "₹999", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800&auto=format&fit=crop", href: "/products/womens-training-tank", badge: "Bestseller" },
]

export function FeaturedProductsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { align: "start", loop: true, skipSnaps: false, dragFree: true },
    [AutoScroll({ playOnInit: true, stopOnInteraction: false, stopOnMouseEnter: true, speed: 1 })]
  )
  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false)
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false)

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setPrevBtnEnabled(emblaApi.canScrollPrev())
    setNextBtnEnabled(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on("select", onSelect)
    emblaApi.on("reInit", onSelect)
  }, [emblaApi, onSelect])

  return (
    <section className="py-24 bg-zinc-950 overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <p className="text-white/60 uppercase tracking-[0.2em] text-xs font-semibold mb-3">Our Collection</p>
            <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight">Featured Products</h2>
          </div>
          <div className="flex gap-4">
            <button
              onClick={scrollPrev}
              disabled={!prevBtnEnabled}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white transition-all hover:bg-white hover:text-black hover:scale-105 disabled:opacity-30 disabled:hover:scale-100 disabled:hover:bg-transparent disabled:hover:text-white"
              aria-label="Previous slide"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollNext}
              disabled={!nextBtnEnabled}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white transition-all hover:bg-white hover:text-black hover:scale-105 disabled:opacity-30 disabled:hover:scale-100 disabled:hover:bg-transparent disabled:hover:text-white"
              aria-label="Next slide"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="pl-4 md:pl-auto">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6 md:gap-8 ml-4 md:ml-auto max-w-[1920px] mx-auto px-0 md:px-8 cursor-grab active:cursor-grabbing">
            {products.map((product) => (
              <div className="flex-[0_0_80%] sm:flex-[0_0_45%] md:flex-[0_0_35%] lg:flex-[0_0_25%] min-w-0" key={product.title}>
                <Link href={product.href} className="group block select-none">
                  <div className="relative aspect-[3/4] mb-5 overflow-hidden rounded-md bg-neutral-900 border border-white/5">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      sizes="(max-width: 768px) 80vw, (max-width: 1024px) 35vw, 25vw"
                      draggable={false}
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-500" />
                    {product.badge && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-black/30 backdrop-blur-md text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/10 uppercase tracking-widest pointer-events-none">
                          {product.badge}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between items-start gap-4 pr-2">
                    <h3 className="text-base text-white/90 font-medium group-hover:text-white transition-colors">{product.title}</h3>
                    <p className="text-base text-white/80 shrink-0 font-light">{product.price}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
