import { Star } from "lucide-react"

const testimonials = [
    {
        name: "Priya S.",
        city: "Mumbai",
        rating: 5,
        text: "I've never felt so comfortable during a workout! No more adjusting, no more VPL. These leggings are a game changer.",
        avatar: "PS",
    },
    {
        name: "Ananya K.",
        city: "Delhi",
        rating: 5,
        text: "Ordered 2 pairs immediately after trying the first one. The built-in lining is so soft and stays in place perfectly.",
        avatar: "AK",
    },
    {
        name: "Meera R.",
        city: "Bangalore",
        rating: 5,
        text: "Finally a solution to the VPL problem! Wore these for a 90-min yoga class and forgot I was even wearing them.",
        avatar: "MR",
    },
]

function Stars({ count }: { count: number }) {
    return (
        <div className="flex gap-0.5">
            {Array.from({ length: count }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            ))}
        </div>
    )
}

export function SocialProofSection() {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <p className="text-[#e8596a] font-semibold tracking-widest uppercase text-sm mb-3">Real Women. Real Results.</p>
                    <h2 className="text-3xl md:text-4xl font-heading font-black text-secondary mb-2">
                        Join 1,000+ Women Who&apos;ve Made the Switch
                    </h2>
                    <div className="flex items-center justify-center gap-2 mt-4">
                        <Stars count={5} />
                        <span className="text-sm text-muted-foreground">4.9/5 from 1,247 reviews</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {testimonials.map(({ name, city, rating, text, avatar }) => (
                        <div key={name} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                            <Stars count={rating} />
                            <p className="text-sm text-gray-700 mt-3 mb-5 leading-relaxed">&quot;{text}&quot;</p>
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-[#e8596a] flex items-center justify-center text-white font-bold text-xs">
                                    {avatar}
                                </div>
                                <div>
                                    <p className="font-semibold text-sm text-secondary">{name}</p>
                                    <p className="text-xs text-muted-foreground">{city}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex flex-wrap justify-center gap-8 mt-12 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-heading font-black text-secondary">1,247</span>
                        <span>5-Star Reviews</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-heading font-black text-secondary">30-Day</span>
                        <span>Free Returns</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-heading font-black text-secondary">Free</span>
                        <span>Shipping Always</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
