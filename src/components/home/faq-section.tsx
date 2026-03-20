import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
    {
        q: "Do I still need to wear underwear?",
        a: "No! The built-in innerwear lining replaces the need for separate underwear entirely.",
    },
    {
        q: "How do I wash these leggings?",
        a: "Machine wash cold, gentle cycle. Hang dry for best results.",
    },
    {
        q: "Is it hygienic?",
        a: "Yes! The inner lining is made with anti-microbial fabric that prevents bacterial growth and odor.",
    },
    {
        q: "How do I choose my size?",
        a: "Use our size guide. We recommend going with your usual size. The 4-way stretch fabric adapts to your body.",
    },
    {
        q: "What is the return policy?",
        a: "We offer free returns within 30 days of delivery. No questions asked.",
    },
    {
        q: "Can I wear these for high-intensity workouts?",
        a: "Absolutely. These are designed specifically for high-intensity training, yoga, running, and all forms of exercise.",
    },
]

export function FAQSection() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-2xl">
                <div className="text-center mb-10">
                    <p className="text-[#e8596a] font-semibold tracking-widest uppercase text-sm mb-3">Got Questions?</p>
                    <h2 className="text-3xl md:text-4xl font-heading font-black text-secondary">
                        Frequently Asked Questions
                    </h2>
                </div>
                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, i) => (
                        <AccordionItem key={i} value={`item-${i}`}>
                            <AccordionTrigger className="text-left font-semibold text-secondary">
                                {faq.q}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">
                                {faq.a}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    )
}
