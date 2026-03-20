import Link from "next/link"
import Image from "next/image"
import { sampleProducts } from "@/lib/data"
import { Button } from "@/components/ui/button"

export function SecondaryProductsSection() {
    const menProducts = sampleProducts.filter(p => p.category === "Men")

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-10">
                    <p className="text-muted-foreground font-semibold tracking-widest uppercase text-sm mb-3">Also Available</p>
                    <h2 className="text-2xl md:text-3xl font-heading font-bold text-secondary">
                        Complete Your Fit
                    </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
                    {menProducts.map((product) => (
                        <Link key={product.id} href={`/products/${product.slug}`} className="group block">
                            <div className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="relative aspect-square">
                                    <Image
                                        src={product.images[0]}
                                        alt={product.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    {product.badge && (
                                        <span className="absolute top-3 left-3 bg-secondary text-white text-xs font-bold px-2 py-1 rounded">
                                            {product.badge}
                                        </span>
                                    )}
                                </div>
                                <div className="p-4">
                                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{product.subCategory}</p>
                                    <h3 className="font-semibold text-secondary text-sm mb-2">{product.title}</h3>
                                    <p className="font-bold text-secondary">₹{product.price.toLocaleString()}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
                <div className="text-center mt-8">
                    <Button asChild variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-white rounded-none px-8">
                        <Link href="/men">View All Men&apos;s →</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
