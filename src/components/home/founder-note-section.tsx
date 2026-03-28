"use client"

import Image from "next/image"
import { Play } from "lucide-react"
import { useState } from "react"

export function FounderNoteSection() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section className="py-24 bg-[#FAFAFA] text-black overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-8 max-w-[1400px]">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Video Placeholder */}
          <div className="relative w-full aspect-[4/3] md:aspect-square lg:aspect-[4/3] rounded-[2rem] overflow-hidden group bg-neutral-200 shadow-2xl">
            {!isPlaying ? (
              <div 
                className="absolute inset-0 cursor-pointer"
                onClick={() => setIsPlaying(true)}
              >
                <Image
                  src="https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1200&auto=format&fit=crop"
                  alt="Founder Video Placeholder"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors duration-500 transition-all">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] group-hover:scale-110 transition-transform duration-500 ease-out">
                    <Play className="w-8 h-8 text-black ml-1.5" fill="currentColor" />
                  </div>
                </div>
              </div>
            ) : (
              <video 
                className="absolute inset-0 w-full h-full object-cover rounded-[2rem] bg-black"
                autoPlay 
                controls 
                src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
              >
                Your browser does not support the video tag.
              </video>
            )}
          </div>

          {/* Text Content */}
          <div className="flex flex-col justify-center max-w-xl">
            <p className="text-[#3a68d8] uppercase tracking-[0.15em] text-xs font-semibold mb-6">
              FROM OUR FOUNDER
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-8 leading-[1.15] tracking-tight text-slate-900">
              Built with <span className="italic font-serif text-slate-700">intention.</span><br />
              Backed by <span className="italic font-serif text-slate-700">conviction.</span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-12 font-light">
              At Drakkar Active, we set out to create performance wear that doesn't compromise on functionality, aesthetics, or integrity. What started as a personal frustration is now a collective mission: to raise the bar for activewear.
            </p>
            <p className="text-[#3a68d8] uppercase tracking-[0.1em] text-xs font-medium">
              FOUNDER
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
