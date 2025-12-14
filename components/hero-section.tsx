import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Database, Zap, Target } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative section-padding-lg">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />

      <div className="container relative">
        <div className="prose-width text-center">
          <div className="mb-8 flex justify-center">
            <div className="flex items-center space-x-2 rounded-full border bg-muted px-4 py-2 text-sm">
              <Zap className="h-4 w-4 text-primary" />
              <span className="font-medium">Break the AI Data Bottleneck</span>
            </div>
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Premium STEM Datasets{" "}
            <span className="text-primary">Starting at $19.99</span>
          </h1>

          <p className="mb-8 text-xl text-muted-foreground text-pretty max-w-2xl mx-auto leading-relaxed">
            High-quality datasets for AI training. Instant download.
            Expert-validated problems in mathematics, physics, and chemistry.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/datasets">
              <Button size="lg" className="text-lg px-8 h-12">
                Buy Datasets Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href="/sample-datasets/sample-output.zip" download>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 h-12 bg-transparent"
              >
                Free Sample
              </Button>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center safe-padding">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">Premium Quality</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Carefully curated and validated datasets from leading research
                institutions
              </p>
            </div>

            <div className="flex flex-col items-center text-center safe-padding">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">
                Challenging Problems
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Complex STEM problems designed to test and improve AI model
                capabilities
              </p>
            </div>

            <div className="flex flex-col items-center text-center safe-padding">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">Instant Access</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Download immediately after purchase with comprehensive
                documentation
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
