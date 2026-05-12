import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Pink Store has completely transformed my wardrobe. The quality is exceptional and the pieces are so unique!",
    author: "Sarah M.",
    role: "Fashion Enthusiast",
  },
  {
    quote: "I&apos;ve never received so many compliments. The beauty products are divine and ship so quickly.",
    author: "Emma L.",
    role: "Beauty Blogger",
  },
  {
    quote: "Finally, a store that understands feminine elegance. Every piece feels thoughtfully curated.",
    author: "Jessica K.",
    role: "Loyal Customer",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm font-medium tracking-widest text-primary uppercase mb-2">
            Recognition
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            What Our Customers Say
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <article
              key={index}
              className="bg-card rounded-2xl p-6 md:p-8 border border-border"
            >
              <Quote className="h-8 w-8 text-primary/40 mb-4" />
              <blockquote className="text-foreground leading-relaxed mb-6">
                {`"${testimonial.quote}"`}
              </blockquote>
              <footer>
                <p className="font-medium text-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
