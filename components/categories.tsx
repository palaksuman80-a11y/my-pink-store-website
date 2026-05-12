import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const categories = [
  {
    name: "Fashion",
    count: "124 Products",
    description: "Dresses, tops, and accessories",
    gradient: "from-primary/30 to-accent/20",
  },
  {
    name: "Beauty",
    count: "86 Products", 
    description: "Skincare, makeup, and fragrances",
    gradient: "from-accent/30 to-secondary/40",
  },
  {
    name: "Accessories",
    count: "52 Products",
    description: "Bags, jewelry, and more",
    gradient: "from-secondary/40 to-primary/20",
  },
]

export function Categories() {
  return (
    <section id="shop" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm font-medium tracking-widest text-primary uppercase mb-2">
            Categories
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Shop by Category
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`#${category.name.toLowerCase()}`}
              className="group relative aspect-[4/5] rounded-3xl overflow-hidden"
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient}`} />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                <div className="flex justify-end">
                  <div className="w-10 h-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{category.count}</p>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground">{category.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
