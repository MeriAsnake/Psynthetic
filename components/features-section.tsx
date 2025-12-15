import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Calculator, Atom, Microscope, Cpu } from "lucide-react";

const features = [
  {
    icon: Calculator,
    title: "Instant Download",
    badge: "Fast",
  },
  {
    icon: Atom,
    title: "Expert Validated",
    badge: "Quality",
  },
  {
    icon: Brain,
    title: "Multiple Formats",
    badge: "JSON/CSV",
  },
  {
    icon: Cpu,
    title: "Commercial License",
    badge: "Included",
  },
];

export function FeaturesSection() {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container">
        <div className="prose-width text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-balance">
            Why you Choose Our Datasets
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Everything you need for successful AI training
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader className="safe-padding-y">
                <div className="flex flex-col items-center space-y-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  {feature.badge && (
                    <Badge variant="secondary" className="text-xs">{feature.badge}</Badge>
                  )}
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}