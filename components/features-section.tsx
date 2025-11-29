import { Zap, Lock, BarChart3 } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Process workflows up to 10x faster with intelligent automation and smart resource allocation.",
    },
    {
      icon: Lock,
      title: "Enterprise Secure",
      description: "Bank-grade encryption and compliance standards keep your data safe and your team protected.",
    },
    {
      icon: BarChart3,
      title: "Real-time Analytics",
      description: "Get actionable insights with comprehensive dashboards and real-time performance tracking.",
    },
  ]

  return (
    <section className="w-full py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Powerful features built for results
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Everything you need to streamline operations and drive growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group relative rounded-lg border border-border bg-card p-8 hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                {/* Icon Container */}
                <div className="mb-6 inline-flex rounded-lg bg-primary/10 p-3">
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>

                {/* Subtle accent bar on hover */}
                <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-accent rounded-t-lg group-hover:w-full transition-all duration-300" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
