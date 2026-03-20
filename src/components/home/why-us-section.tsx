import { Users, Zap, Shirt, TrendingUp, Star, RotateCcw } from "lucide-react"

const reasons = [
    {
        icon: Users,
        title: "Engineered for Women",
        description: "60% of our range is designed exclusively for women's performance, with the body in mind.",
    },
    {
        icon: Zap,
        title: "Hero Technology",
        description: "Our patent-pending built-in innerwear eliminates layers without compromise.",
    },
    {
        icon: Shirt,
        title: "Premium Fabrics",
        description: "4-way stretch, moisture-wicking, anti-microbial fabric engineered for peak performance.",
    },
    {
        icon: TrendingUp,
        title: "Form Meets Function",
        description: "Fashion-forward designs that perform as hard as you do.",
    },
    {
        icon: Star,
        title: "1000+ Happy Athletes",
        description: "Trusted by warriors across India with a 4.9/5 star rating.",
    },
    {
        icon: RotateCcw,
        title: "Free & Easy Returns",
        description: "30-day hassle-free returns. We stand behind every stitch.",
    },
]

export function WhyUsSection() {
    return (
        <section className="py-24 bg-secondary">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <p className="text-[#e8596a] font-semibold tracking-widest uppercase text-sm mb-3">
                        Our Promise
                    </p>
                    <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight">
                        Why Drakkar?
                    </h2>
                    <p className="text-gray-400 mt-4 text-lg max-w-xl mx-auto">
                        The Standard for Performance Wear
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reasons.map((reason) => {
                        const Icon = reason.icon
                        return (
                            <div
                                key={reason.title}
                                className="flex flex-col gap-4 p-6 rounded-xl border border-white/10 bg-white/5 hover:border-[#e8596a]/40 hover:bg-white/10 transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-full bg-[#e8596a]/15 flex items-center justify-center group-hover:bg-[#e8596a]/25 transition-colors">
                                    <Icon className="h-6 w-6 text-[#e8596a]" />
                                </div>
                                <h3 className="text-white font-heading font-bold text-lg">
                                    {reason.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {reason.description}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
