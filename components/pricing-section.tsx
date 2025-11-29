"use client"

import { useState } from "react"
import { Check } from "lucide-react"

export function PricingSection() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annual">("monthly")
  const [selectedTier, setSelectedTier] = useState<string>("Pro")

  const tiers = [
    {
      name: "Basic",
      price: billingPeriod === "monthly" ? "$29" : "$290",
      period: billingPeriod === "monthly" ? "/month" : "/year",
      description: "Perfect for getting started",
      features: ["Up to 10 projects", "5 GB storage", "Basic analytics", "Email support", "Core features"],
      cta: "Start Free",
      highlighted: false,
    },
    {
      name: "Pro",
      price: billingPeriod === "monthly" ? "$99" : "$990",
      period: billingPeriod === "monthly" ? "/month" : "/year",
      description: "Best for growing teams",
      features: [
        "Unlimited projects",
        "500 GB storage",
        "Advanced analytics",
        "Priority email & chat support",
        "All Basic features",
        "Custom integrations",
        "API access",
      ],
      cta: "Start Free",
      highlighted: true,
    },
    {
      name: "Premium",
      price: billingPeriod === "monthly" ? "$299" : "$2990",
      period: billingPeriod === "monthly" ? "/month" : "/year",
      description: "For enterprise needs",
      features: [
        "Everything in Pro",
        "5 TB storage",
        "Custom analytics",
        "24/7 phone & email support",
        "Dedicated account manager",
        "Advanced security",
        "SLA guarantee",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Choose the perfect plan for your needs. Always flexible to scale as you grow.
          </p>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                billingPeriod === "monthly"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-muted"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("annual")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                billingPeriod === "annual"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-muted"
              }`}
            >
              Annual
              <span className="ml-2 text-xs bg-accent text-accent-foreground px-2 py-1 rounded-full">Save 17%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6">
          {tiers.map((tier, index) => (
            <div
              key={index}
              onClick={() => setSelectedTier(tier.name)}
              className={`relative rounded-lg border transition-all duration-300 hover:shadow-lg cursor-pointer ${
                selectedTier === tier.name
                  ? "border-primary bg-card shadow-lg ring-2 ring-primary md:scale-105"
                  : tier.highlighted
                    ? "border-primary bg-card shadow-lg md:scale-105"
                    : "border-border bg-card hover:border-primary/50"
              }`}
            >
              {selectedTier === tier.name ? (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    Selected
                  </span>
                </div>
              ) : tier.highlighted ? (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    Recommended
                  </span>
                </div>
              ) : null}

              <div className="p-8">
                {/* Tier Name */}
                <h3 className="text-2xl font-bold text-foreground mb-2">{tier.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{tier.description}</p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                    <span className="text-muted-foreground">{tier.period}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-all mb-8 ${
                    tier.highlighted
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/90 border border-border"
                  }`}
                >
                  {tier.cta}
                </button>

                {/* Features List */}
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">What's Included</p>
                  <ul className="space-y-3">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Need a custom plan? We offer enterprise solutions for large organizations.
          </p>
          <button className="text-primary font-semibold hover:underline">Contact our sales team →</button>
        </div>
      </div>
    </section>
  )
}
