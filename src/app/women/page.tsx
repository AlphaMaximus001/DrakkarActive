import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { sampleProducts } from "@/lib/data"

export default function WomenPage() {
    const heroProduct = sampleProducts.find(p => p.slug === "leggings-with-built-in-innerwear")
    const otherWomenProducts = sampleProducts.filter(
        p => p.category === "Women" && p.slug !== "leggings-with-built-in-innerwear"
    )

    return (
        <main className="min-h-screen pt-24 pb-16">
            <div className="container mx-auto px-4">
                <div className="mb-10">
                    <h1 className="text-3xl md:text-4xl font-heading font-black text-secondary mb-2">
                        Women&apos;s Collection
                    </h1>
                    <p className="text-muted-foreground">
                        Performance activewear crafted for women who move with purpose.
                    </p>
                </div>

                {/* Hero Product — Featured */}
                {heroProduct && (
                <div className="mb-14">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#e8596a] mb-4">
                        ★ Hero Product
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                        <div className="relative aspect-[4/3] md:aspect-auto">
                            <Image
                                src={heroProduct.images[0]}
                                alt={heroProduct.title}
                                fill
                                className="object-cover"
                                priority
                            />
                            {heroProduct.badge && (
                                <span className="absolute top-4 left-4 bg-[#e8596a] text-white text-xs font-bold px-3 py-1 rounded">
                                    {heroProduct.badge}
                                </span>
                            )}
                        </div>
                        <div className="bg-secondary text-white p-8 md:p-12 flex flex-col justify-center gap-6">
                            <div>
                                <p className="text-[#e8596a] text-xs font-bold uppercase tracking-widest mb-2">
                                    {heroProduct.subCategory}
                                </p>
                                <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-black uppercase leading-tight mb-3">
                                    {heroProduct.title}
                                </h2>
                                {heroProduct.tagline && (
                                    <p className="text-gray-300 text-base mb-4 italic">{heroProduct.tagline}</p>
                                )}
                                <p className="text-gray-300 text-sm leading-relaxed">
                                    {heroProduct.description}
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-2xl font-bold">
                                    ₹{heroProduct.price.toLocaleString()}
                                </span>
                                {heroProduct.mrp && heroProduct.mrp > heroProduct.price && (
                                    <span className="text-gray-400 line-through text-sm">
                                        ₹{heroProduct.mrp.toLocaleString()}
                                    </span>
                                )}
                            </div>
                            {heroProduct.rating && (
                                <p className="text-sm text-gray-400 -mt-4">
                                    ⭐ {heroProduct.rating} · {heroProduct.reviewCount?.toLocaleString()} reviews
                                </p>
                            )}
                            <div className="flex flex-col sm:flex-row gap-3">
                                <Button
                                    asChild
                                    className="bg-[#e8596a] hover:bg-[#d44a5a] text-white font-bold rounded-none px-8 py-5"
                                >
                                    <Link href={`/products/${heroProduct.slug}`}>
                                        Shop Now — ₹{heroProduct.price.toLocaleString()}
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    className="border-white text-white hover:bg-white hover:text-secondary font-bold rounded-none px-8 py-5 bg-transparent"
                                >
                                    <Link href={`/products/${heroProduct.slug}?sizeGuide=true`}>
                                        View Size Guide
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
                )}

                {/* Other Women's Products */}
                {otherWomenProducts.length > 0 && (
                    <div>
                        <h2 className="text-xl font-heading font-bold text-secondary mb-6 uppercase tracking-wide">
                            Also For Women
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {otherWomenProducts.map((product) => (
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
                                            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                                                {product.subCategory}
                                            </p>
                                            <h3 className="font-semibold text-secondary mb-1">{product.title}</h3>
                                            <div className="flex items-center gap-2">
                                                <p className="font-bold text-secondary">
                                                    ₹{product.price.toLocaleString()}
                                                </p>
                                                {product.mrp && product.mrp > product.price && (
                                                    <p className="text-sm text-muted-foreground line-through">
                                                        ₹{product.mrp.toLocaleString()}
                                                    </p>
                                                )}
                                            </div>
                                            {product.rating && (
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    ⭐ {product.rating} ({product.reviewCount})
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </main>
    )
}
