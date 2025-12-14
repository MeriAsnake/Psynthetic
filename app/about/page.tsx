import { PageLayout } from "@/components/page-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Target, Users, Database, Award, Zap } from "lucide-react";

export default function AboutPage() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container text-center">
          <Badge variant="outline" className="mb-6">
            About Psynthetic
          </Badge>
          <h1 className="text-5xl font-bold mb-6">
            Premium STEM Datasets for AI Research
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We provide high-quality, challenging STEM datasets designed to push
            the boundaries of AI models and accelerate research in mathematics,
            physics, chemistry, and beyond.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              To democratize access to premium STEM datasets and enable
              researchers, students, and AI practitioners to train more capable
              models on scientifically rigorous problems.
            </p>
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div>
                <h3 className="text-xl font-semibold mb-4">Quality First</h3>
                <p className="text-muted-foreground">
                  Every dataset is carefully curated, validated by domain
                  experts, and formatted for immediate use in machine learning
                  pipelines.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Research Impact</h3>
                <p className="text-muted-foreground">
                  Our datasets are designed to challenge current AI capabilities
                  and drive meaningful progress in scientific computing and
                  reasoning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Psynthetic?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <div className="mx-auto mb-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Database className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Premium Quality</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Expertly crafted datasets with comprehensive documentation,
                  clean formatting, and rigorous validation.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <div className="mx-auto mb-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Brain className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Challenging Problems</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Advanced STEM problems that test reasoning, problem-solving,
                  and domain-specific knowledge.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <div className="mx-auto mb-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Instant Access</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Secure payment processing with immediate download access and
                  lifetime re-download privileges.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <div className="text-muted-foreground">Problems Solved</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <div className="text-muted-foreground">Dataset Collections</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">0.27%</div>
              <div className="text-muted-foreground">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Download Access</div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
