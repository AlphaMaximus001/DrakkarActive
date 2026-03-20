export interface Product {
    id: string
    slug: string
    title: string
    price: number
    mrp?: number
    category: string
    subCategory: string
    badge?: string
    tagline?: string
    rating?: number
    reviewCount?: number
    colors: { name: string; value: string; image: string }[]
    sizes: string[]
    description: string
    details: string[]
    features?: { icon: string; label: string; description: string }[]
    material: string
    shipping: string
    images: string[]
    inStock?: boolean
}

export const sampleProducts: Product[] = [
    {
        id: "hero-leggings",
        slug: "leggings-with-built-in-innerwear",
        title: "Leggings With Built-in Innerwear",
        price: 2499,
        mrp: 3499,
        category: "Women",
        subCategory: "Leggings",
        badge: "Hero Product",
        tagline: "Two garments. One intelligent design.",
        rating: 4.9,
        reviewCount: 1247,
        colors: [
            { name: "Midnight Black", value: "#000000", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=1000&auto=format&fit=crop" },
            { name: "Deep Navy", value: "#1a237e", image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=1000&auto=format&fit=crop" },
            { name: "Forest Green", value: "#1b5e20", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1000&auto=format&fit=crop" },
        ],
        sizes: ["XS", "S", "M", "L", "XL", "2XL"],
        description: "The world's first leggings with built-in innerwear lining. No more separate underwear, no more panty lines, no more adjustments. Just pure performance.",
        details: [
            "Built-in innerwear lining (no separate underwear needed)",
            "Seamless construction (zero visible panty lines)",
            "4-way stretch performance fabric",
            "Anti-microbial treatment",
            "Sweat-wicking technology",
            "No-shift, stay-put fit",
            "High-rise waistband",
        ],
        features: [
            { icon: "shield", label: "No VPL", description: "Zero visible panty lines" },
            { icon: "zap", label: "No Shifting", description: "Stay-put fit all day" },
            { icon: "droplets", label: "Sweat-Wicking", description: "Stays fresh during workouts" },
            { icon: "layers", label: "One-Step Dressing", description: "No separate underwear needed" },
            { icon: "stretch", label: "4-Way Stretch", description: "Move freely in all directions" },
            { icon: "shield-check", label: "Anti-Microbial", description: "Hygiene protection built-in" },
        ],
        material: "78% Nylon, 22% Spandex | Lining: 85% Modal, 15% Spandex",
        shipping: "Free standard shipping on all orders. Returns accepted within 30 days.",
        images: [
            "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1544216428-6a1b64ddca4e?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1000&auto=format&fit=crop",
        ]
    },
    {
        id: "prod_1",
        slug: "combat-tees-item-1",
        title: "Drakkar Performance Tech Tee",
        price: 999,
        category: "Men",
        subCategory: "Training",
        badge: "Best Seller",
        rating: 4.8,
        reviewCount: 124,
        colors: [
            { name: "Slate Grey", value: "#334155", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop" },
            { name: "Midnight Black", value: "#000000", image: "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?q=80&w=1000&auto=format&fit=crop" },
        ],
        sizes: ["XS", "S", "M", "L", "XL", "2XL"],
        description: "Engineered for peak performance. The Drakkar Performance Tech Tee features our signature moisture-wicking fabric that keeps you cool when the heat turns up.",
        details: [
            "Athletic fit",
            "Moisture-wicking technology",
            "4-way stretch fabric",
            "Reinforced seams",
            "Reflective logo details"
        ],
        material: "90% Polyester, 10% Spandex",
        shipping: "Free standard shipping on orders over ₹2000. Returns accepted within 30 days.",
        images: [
            "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1556906781-9a412961d289?q=80&w=1000&auto=format&fit=crop",
        ]
    },
    {
        id: "prod_2",
        slug: "related-item-1",
        title: "Stealth Training Shorts",
        price: 1299,
        category: "Men",
        subCategory: "Shorts",
        rating: 4.6,
        reviewCount: 45,
        colors: [
            { name: "Black", value: "#000000", image: "https://images.unsplash.com/photo-1516726817505-f5ed8251b4a8?q=80&w=1000&auto=format&fit=crop" }
        ],
        sizes: ["S", "M", "L", "XL"],
        description: "Lightweight and breathable shorts designed for high-intensity training.",
        details: ["Quick-dry fabric", "Zipper pockets"],
        material: "100% Polyester",
        shipping: "Free shipping > ₹2000",
        images: ["https://images.unsplash.com/photo-1516726817505-f5ed8251b4a8?q=80&w=1000&auto=format&fit=crop"]
    },
    {
        id: "prod_3",
        slug: "womens-sports-bra",
        title: "Drakkar High-Impact Sports Bra",
        price: 1499,
        mrp: 1999,
        category: "Women",
        subCategory: "Sports Bra",
        badge: "New Arrival",
        rating: 4.7,
        reviewCount: 312,
        colors: [
            { name: "Midnight Black", value: "#000000", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop" },
            { name: "Blush Pink", value: "#f9a8d4", image: "https://images.unsplash.com/photo-1518310383802-640c2de311b6?q=80&w=1000&auto=format&fit=crop" },
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        description: "Maximum support meets minimal distraction. The Drakkar High-Impact Sports Bra is engineered for the most intense workouts with encapsulation support and moisture-wicking fabric.",
        details: [
            "High-impact support",
            "Encapsulation + compression design",
            "Removable pads",
            "Moisture-wicking fabric",
            "Wide comfort straps",
            "Anti-microbial treatment",
        ],
        material: "80% Nylon, 20% Spandex",
        shipping: "Free standard shipping on all orders. Returns accepted within 30 days.",
        images: [
            "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1518310383802-640c2de311b6?q=80&w=1000&auto=format&fit=crop",
        ]
    },
    {
        id: "prod_4",
        slug: "womens-performance-shorts",
        title: "Drakkar Performance Shorts",
        price: 1199,
        mrp: 1599,
        category: "Women",
        subCategory: "Shorts",
        rating: 4.5,
        reviewCount: 198,
        colors: [
            { name: "Midnight Black", value: "#000000", image: "https://images.unsplash.com/photo-1548586196-aa5803b77379?q=80&w=1000&auto=format&fit=crop" },
            { name: "Deep Navy", value: "#1a237e", image: "https://images.unsplash.com/photo-1591243315780-978fd00ff9db?q=80&w=1000&auto=format&fit=crop" },
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        description: "Lightweight performance shorts built for speed and agility. Featuring a built-in liner and secure waistband.",
        details: [
            "Built-in liner",
            "Secure zip pocket",
            "4-way stretch",
            "Moisture-wicking",
            "Reflective details",
        ],
        material: "88% Polyester, 12% Spandex",
        shipping: "Free standard shipping on all orders. Returns accepted within 30 days.",
        images: [
            "https://images.unsplash.com/photo-1548586196-aa5803b77379?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1591243315780-978fd00ff9db?q=80&w=1000&auto=format&fit=crop",
        ]
    },
    {
        id: "prod_5",
        slug: "womens-training-tank",
        title: "Drakkar Seamless Training Tank",
        price: 999,
        mrp: 1399,
        category: "Women",
        subCategory: "Training",
        rating: 4.6,
        reviewCount: 156,
        colors: [
            { name: "Sage Green", value: "#84a98c", image: "https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?q=80&w=1000&auto=format&fit=crop" },
            { name: "Midnight Black", value: "#000000", image: "https://images.unsplash.com/photo-1601925228075-1f8e0c5cd0a0?q=80&w=1000&auto=format&fit=crop" },
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        description: "Seamlessly crafted for maximum comfort and range of motion. The perfect top for yoga, pilates, or any studio workout.",
        details: [
            "Seamless knit construction",
            "Built-in shelf bra",
            "Moisture-wicking",
            "4-way stretch",
            "Cropped fit",
        ],
        material: "75% Nylon, 25% Spandex",
        shipping: "Free standard shipping on all orders. Returns accepted within 30 days.",
        images: [
            "https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1601925228075-1f8e0c5cd0a0?q=80&w=1000&auto=format&fit=crop",
        ]
    }
]

export function getProductBySlug(slug: string): Product | undefined {
    return sampleProducts.find(p => p.slug === slug) || sampleProducts[0]
}
