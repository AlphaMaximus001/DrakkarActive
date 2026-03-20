import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2000&auto=format&fit=crop"
                    alt="DrakkarActive — Performance Activewear for Women & Men"
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/60 z-10" />
            </div>

            <div className="relative z-20 container flex flex-col items-center text-center gap-6 px-4">
                <p className="text-[#e8596a] font-semibold tracking-widest uppercase text-sm">
                    Performance Activewear · Women &amp; Men
                </p>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black text-white tracking-tight drop-shadow-xl uppercase max-w-4xl leading-tight">
                    Move Without Limits
                </h1>
                <p className="text-lg md:text-xl text-gray-200 max-w-2xl font-body">
                    From our hero product — leggings with built-in innerwear — to sports bras, training tanks &amp; performance shorts. Everything you need to train harder.
                </p>

                <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-300 mt-2">
                    <span>✓ Free Shipping</span>
                    <span>✓ Easy Returns</span>
                    <span>✓ 1000+ Happy Customers</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-6">
                    <Button asChild size="lg" className="bg-[#e8596a] hover:bg-[#d44a5a] text-white font-bold px-10 py-6 text-lg tracking-wider rounded-none">
                        <Link href="/women">Shop Women&apos;s</Link>
                    </Button>
                    <Button asChild size="lg" className="bg-white/10 hover:bg-white/20 border border-white text-white font-bold px-10 py-6 text-lg tracking-wider rounded-none backdrop-blur-sm">
                        <Link href="/men">Shop Men&apos;s</Link>
                    </Button>
                </div>

                <div className="mt-4">
                    <Link
                        href="/products/leggings-with-built-in-innerwear"
                        className="text-sm text-gray-300 underline underline-offset-4 hover:text-white transition-colors"
                    >
                        ★ See our Hero Product — Leggings with Built-in Innerwear →
                    </Link>
                </div>
            </div>
        </section>
    )
}
