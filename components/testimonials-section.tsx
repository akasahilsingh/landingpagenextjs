import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      quote:
        "What once took an hour to deploy a hotfix now takes just 15 minutes, and rolling back changes happens in seconds.",
      author: "Sarah Johnson",
      company: "Notion",
      role: "Engineering Lead",
      rating: 5,
    },
    {
      id: 2,
      quote:
        "We spend so much less time thinking about load performance because of the optimizations this platform offers us.",
      author: "Charlton Roberts",
      company: "Adobe",
      role: "Senior Manager of Product Engineering",
      rating: 5,
    },
    {
      id: 3,
      quote: "With this platform, our team boosted Black Friday revenue by 22% and increased conversion rates by 76%.",
      author: "Michael Chen",
      company: "Paige",
      role: "VP of Product",
      rating: 5,
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Loved by teams worldwide</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what industry leaders have to say about their experience
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow duration-300"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-card-foreground mb-6 leading-relaxed">"{testimonial.quote}"</p>

              {/* Author Info */}
              <div className="border-t border-border pt-4">
                <p className="font-medium text-card-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                <p className="text-sm font-medium text-primary mt-1">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
