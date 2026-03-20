import Link from "next/link"
import { Button } from "@/components/ui/button"

export function FinalCTASection() {
    return (
        <section className="py-24 bg-[#e8596a]">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-5xl font-heading font-black text-white mb-4">
                    Ready to Ditch the Layers?
                </h2>
                <p className="text-white/90 text-lg mb-8 max-w-md mx-auto">
                    Join 1,000+ women who workout without compromise.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild size="lg" className="bg-white text-[#e8596a] hover:bg-gray-100 font-bold px-10 py-6 text-lg rounded-none">
                        <Link href="/products/leggings-with-built-in-innerwear">Buy Now — ₹2,499</Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-[#e8596a] font-bold px-10 py-6 text-lg rounded-none bg-transparent">
                        <Link href="/products/leggings-with-built-in-innerwear?sizeGuide=true">See Size Guide</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
