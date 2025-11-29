import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-background via-background to-muted/30 flex items-center justify-center">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="mx-auto max-w-3xl text-center space-y-8">
          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
              Transform your workflow with{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                intelligent automation
              </span>
            </h1>
          </div>

          {/* Subtext */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            Streamline your business processes, save time, and scale effortlessly. Built for teams that demand
            excellence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button size="lg" className="px-8">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="px-8 bg-transparent hover:bg-blue-600 hover:text-white transition">
              Watch Demo
            </Button>
          </div>

          {/* Trust Badge */}
          <div className="pt-12 border-t border-border">
            <p className="text-sm text-muted-foreground mb-4">Trusted by leading companies</p>
            <div className="flex justify-center items-center gap-8 flex-wrap">
              {["Acme", "GlobalTech", "StartupHub", "Innovation Co"].map((company) => (
                <div key={company} className="text-sm font-medium text-muted-foreground/70">
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
