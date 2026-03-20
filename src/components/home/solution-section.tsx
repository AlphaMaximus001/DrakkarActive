import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Shield, Zap, Droplets, Layers, Move } from "lucide-react"

const features = [
    { icon: Shield, label: "No VPL", description: "Seamless construction eliminates visible panty lines" },
    { icon: Zap, label: "No Shifting", description: "Stay-put design, no adjustments needed" },
    { icon: Droplets, label: "Sweat-Wicking", description: "Advanced moisture management keeps you dry" },
    { icon: Layers, label: "One-Step Dressing", description: "Built-in innerwear — no extra layer" },
    { icon: Move, label: "4-Way Stretch", description: "Full range of motion, every direction" },
]

export function SolutionSection() {
    return (
        <section className="py-20 bg-secondary text-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <p className="text-[#e8596a] font-semibold tracking-widest uppercase text-sm mb-3">The Solution</p>
                    <h2 className="text-3xl md:text-4xl font-heading font-black mb-4">
                        What if your leggings already had everything?
                    </h2>
                    <p className="text-gray-300 max-w-xl mx-auto">
                        Introducing the first leggings with a built-in innerwear lining — engineered from the ground up for women who move.
                    </p>
                </div>
                <div className="flex flex-col lg:flex-row items-center gap-12 max-w-5xl mx-auto">
                    <div className="relative w-full lg:w-1/2 aspect-[3/4] rounded-2xl overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=1000&auto=format&fit=crop"
                            alt="Leggings with built-in innerwear"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="w-full lg:w-1/2 space-y-5">
                        {features.map(({ icon: Icon, label, description }) => (
                            <div key={label} className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#e8596a]/20 flex items-center justify-center shrink-0">
                                    <Icon className="h-5 w-5 text-[#e8596a]" />
                                </div>
                                <div>
                                    <p className="font-bold text-white">{label}</p>
                                    <p className="text-sm text-gray-400">{description}</p>
                                </div>
                            </div>
                        ))}
                        <div className="pt-4">
                            <Button asChild className="bg-[#e8596a] hover:bg-[#d44a5a] text-white rounded-none px-8 py-5 text-base font-bold">
                                <Link href="/products/leggings-with-built-in-innerwear">See Full Details →</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
