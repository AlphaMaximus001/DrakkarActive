const testimonials = [
    {
        name: "Priya S.",
        location: "Mumbai",
        gender: "women" as const,
        stars: 5,
        quote: "I've never felt so comfortable during a workout! No more adjusting, no more VPL. Game changer.",
    },
    {
        name: "Ananya K.",
        location: "Delhi",
        gender: "women" as const,
        stars: 5,
        quote: "The built-in lining stays in place perfectly. I bought 3 pairs the same week.",
    },
    {
        name: "Meera R.",
        location: "Bangalore",
        gender: "women" as const,
        stars: 5,
        quote: "Wore these for a 90-min yoga class and forgot I was even wearing them.",
    },
    {
        name: "Rahul V.",
        location: "Chennai",
        gender: "men" as const,
        stars: 5,
        quote: "The CoreLiner Shorts are the most comfortable shorts I've ever trained in. Zero chafing.",
    },
    {
        name: "Arjun M.",
        location: "Pune",
        gender: "men" as const,
        stars: 5,
        quote: "Finally gym wear that looks premium AND performs. The compression is on another level.",
    },
    {
        name: "Vikram S.",
        location: "Hyderabad",
        gender: "men" as const,
        stars: 5,
        quote: "Ordered the Combat Tee on a whim. Now it's my only gym shirt. Incredible quality.",
    },
]

function StarRating({ count }: { count: number }) {
    return (
        <div className="flex gap-0.5">
            {Array.from({ length: count }).map((_, i) => (
                <svg key={i} className="w-4 h-4 text-[#e8596a] fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.285-3.957a1 1 0 00-.364-1.118L2.062 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.049 2.927z" />
                </svg>
            ))}
        </div>
    )
}

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[number] }) {
    const initials = testimonial.name.split(" ").map(n => n[0]).join("")
    return (
        <div className="flex flex-col gap-4 p-6 rounded-xl bg-white/5 border border-white/10 hover:border-[#e8596a]/30 transition-all duration-300 relative">
            <span className="absolute top-4 right-5 text-5xl text-[#e8596a]/20 font-serif leading-none select-none">&ldquo;</span>
            <StarRating count={testimonial.stars} />
            <p className="text-gray-300 text-sm leading-relaxed italic">
                &ldquo;{testimonial.quote}&rdquo;
            </p>
            <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-[#e8596a]/20 flex items-center justify-center text-[#e8596a] font-bold text-sm shrink-0">
                    {initials}
                </div>
                <div>
                    <p className="text-white font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-gray-500 text-xs">{testimonial.location}</p>
                </div>
            </div>
        </div>
    )
}

const AGGREGATE_RATING = "4.9 stars"
const REVIEW_COUNT = "1,247+"

export function PremiumTestimonialsSection() {
    const womenReviews = testimonials.filter(t => t.gender === "women")
    const menReviews = testimonials.filter(t => t.gender === "men")

    return (
        <section className="py-24 bg-secondary relative overflow-hidden">
            {/* Subtle grid background */}
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            <div className="container mx-auto px-4 relative">
                <div className="text-center mb-16">
                    <p className="text-[#e8596a] font-semibold tracking-widest uppercase text-sm mb-3">
                        Real Warriors
                    </p>
                    <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight">
                        What Our Warriors Say
                    </h2>
                    <p className="text-gray-400 mt-4 text-lg">
                        ⭐ {AGGREGATE_RATING} &middot; {REVIEW_COUNT} Reviews
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Women column */}
                    <div className="flex flex-col gap-4">
                        <p className="text-[#e8596a] font-bold uppercase tracking-widest text-xs mb-2">
                            Women Warriors
                        </p>
                        {womenReviews.map(t => (
                            <TestimonialCard key={t.name} testimonial={t} />
                        ))}
                    </div>

                    {/* Men column */}
                    <div className="flex flex-col gap-4">
                        <p className="text-[#44A5BD] font-bold uppercase tracking-widest text-xs mb-2">
                            Men Warriors
                        </p>
                        {menReviews.map(t => (
                            <TestimonialCard key={t.name} testimonial={t} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
