import Link from "next/link"
import Image from "next/image"
import { sampleProducts } from "@/lib/data"

export default function MenPage() {
    const menProducts = sampleProducts.filter(p => p.category === "Men")

    return (
        <main className="min-h-screen pt-24 pb-16">
            <div className="container mx-auto px-4">
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-heading font-black text-secondary mb-2">Men&apos;s Collection</h1>
                    <p className="text-muted-foreground">Performance gear engineered for resilience.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {menProducts.map((product) => (
                        <Link key={product.id} href={`/products/${product.slug}`} className="group block">
                            <div className="rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow bg-white">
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
                                    <h2 className="font-semibold text-secondary mb-1">{product.title}</h2>
                                    <div className="flex items-center gap-2">
                                        <p className="font-bold text-secondary">₹{product.price.toLocaleString()}</p>
                                        {product.mrp && product.mrp > product.price && (
                                            <p className="text-sm text-muted-foreground line-through">₹{product.mrp.toLocaleString()}</p>
                                        )}
                                    </div>
                                    {product.rating && (
                                        <p className="text-xs text-muted-foreground mt-1">⭐ {product.rating} ({product.reviewCount})</p>
                                    )}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
                {menProducts.length === 0 && (
                    <p className="text-center text-muted-foreground py-20">No men&apos;s products available yet.</p>
                )}
            </div>
        </main>
    )
}
