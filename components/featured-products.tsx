"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart, ShoppingBag } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Silk Midi Dress",
    price: 129.99,
    category: "Fashion",
    badge: "New",
  },
  {
    id: 2,
    name: "Rose Gold Necklace",
    price: 49.99,
    category: "Accessories",
    badge: "Bestseller",
  },
  {
    id: 3,
    name: "Velvet Blush Palette",
    price: 38.99,
    category: "Beauty",
    badge: null,
  },
  {
    id: 4,
    name: "Cashmere Cardigan",
    price: 89.99,
    category: "Fashion",
    badge: "Sale",
  },
  {
    id: 5,
    name: "Pearl Drop Earrings",
    price: 34.99,
    category: "Accessories",
    badge: null,
  },
  {
    id: 6,
    name: "Hydrating Face Serum",
    price: 54.99,
    category: "Beauty",
    badge: "New",
  },
]

export function FeaturedProducts() {
  const [favorites, setFavorites] = useState<number[]>([])

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    )
  }

  return (
    <section id="collections" className="py-20 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 md:mb-16">
          <div>
            <p className="text-sm font-medium tracking-widest text-primary uppercase mb-2">
              Featured
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Our Bestsellers
            </h2>
          </div>
          <Button variant="outline" className="w-fit">
            View All Products
          </Button>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product) => (
            <article
              key={product.id}
              className="group bg-background rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-shadow"
            >
              {/* Product Image */}
              <div className="relative aspect-square bg-gradient-to-br from-secondary to-accent/30">
                {product.badge && (
                  <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium ${
                    product.badge === "Sale" 
                      ? "bg-destructive text-destructive-foreground" 
                      : "bg-primary text-primary-foreground"
                  }`}>
                    {product.badge}
                  </span>
                )}
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-card/80 backdrop-blur flex items-center justify-center hover:bg-card transition-colors"
                  aria-label={favorites.includes(product.id) ? "Remove from favorites" : "Add to favorites"}
                >
                  <Heart
                    className={`h-4 w-4 ${
                      favorites.includes(product.id) 
                        ? "fill-primary text-primary" 
                        : "text-foreground"
                    }`}
                  />
                </button>
                
                {/* Placeholder content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="font-serif text-2xl text-primary">
                      {product.name.charAt(0)}
                    </span>
                  </div>
                </div>

                {/* Quick Add button - shows on hover */}
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button className="w-full" size="sm">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4 md:p-6">
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                  {product.category}
                </p>
                <h3 className="font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="font-serif text-lg font-bold text-foreground">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
