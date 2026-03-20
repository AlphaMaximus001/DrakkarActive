import Link from "next/link"

const steps = [
    {
        step: "01",
        title: "Choose Your Size",
        description: "Use our size guide to find your perfect fit. The 4-way stretch adapts to your body.",
        cta: { label: "Size Guide", href: "#size-guide" },
    },
    {
        step: "02",
        title: "Wear It",
        description: "No underwear needed. The built-in innerwear lining has you covered. One step, done.",
        cta: null,
    },
    {
        step: "03",
        title: "Perform",
        description: "Zero adjustments. Maximum focus. Just you and your workout.",
        cta: null,
    },
]

export function HowItWorksSection() {
    return (
        <section className="py-20 bg-secondary">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <p className="text-[#e8596a] font-semibold tracking-widest uppercase text-sm mb-3">Simple as 1-2-3</p>
                    <h2 className="text-3xl md:text-4xl font-heading font-black text-white">
                        How It Works
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-0 max-w-4xl mx-auto relative">
                    {steps.map(({ step, title, description, cta }, i) => (
                        <div key={step} className="relative flex flex-col items-center text-center px-8 py-8">
                            {i < steps.length - 1 && (
                                <div className="hidden md:block absolute right-0 top-1/3 w-px h-16 bg-white/20" />
                            )}
                            <div className="w-16 h-16 rounded-full border-2 border-[#e8596a] flex items-center justify-center mb-4">
                                <span className="font-heading font-black text-[#e8596a] text-xl">{step}</span>
                            </div>
                            <h3 className="font-heading font-bold text-white text-lg mb-2">{title}</h3>
                            <p className="text-sm text-gray-400 leading-relaxed mb-3">{description}</p>
                            {cta && (
                                <Link href={cta.href} className="text-[#e8596a] text-sm font-semibold hover:underline">
                                    {cta.label} →
                                </Link>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
