import { CheckCircle } from "lucide-react"

const benefits = [
    { label: "No VPL", sublabel: "Zero visible panty lines" },
    { label: "No Shifting", sublabel: "Stay-put fit all day" },
    { label: "Sweat-Wicking", sublabel: "Stays fresh during workouts" },
    { label: "One-Step Dressing", sublabel: "No separate underwear needed" },
    { label: "Anti-Microbial", sublabel: "Hygiene protection built-in" },
    { label: "4-Way Stretch", sublabel: "Move freely in all directions" },
]

export function BenefitsSection() {
    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-10">
                    <p className="text-[#e8596a] font-semibold tracking-widest uppercase text-sm mb-3">Why It Works</p>
                    <h2 className="text-3xl md:text-4xl font-heading font-black text-secondary">
                        Everything You Need. Nothing You Don&apos;t.
                    </h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                    {benefits.map(({ label, sublabel }) => (
                        <div key={label} className="flex flex-col items-center text-center p-6 rounded-xl bg-gray-50 hover:bg-rose-50 transition-colors">
                            <CheckCircle className="h-8 w-8 text-[#e8596a] mb-3" />
                            <p className="font-heading font-bold text-secondary">{label}</p>
                            <p className="text-xs text-muted-foreground mt-1">{sublabel}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
