import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, Star, Users } from "lucide-react"
import { allDatasets } from "@/lib/datasets"

const datasets = allDatasets.slice(0, 3) // Show first 3 datasets

export function DatasetPreview() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="prose-width text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-balance">Best Selling Datasets</h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Join 2,700+ researchers who trust our premium STEM datasets
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {datasets.map((dataset) => (
            <Card key={dataset.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="safe-padding-y">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline">{dataset.category}</Badge>
                  <Badge variant={dataset.difficulty === "Expert" ? "destructive" : "secondary"}>
                    {dataset.difficulty}
                  </Badge>
                </div>
                <CardTitle className="text-xl text-balance">{dataset.title}</CardTitle>
                <CardDescription className="leading-relaxed">{dataset.description}</CardDescription>
              </CardHeader>
              <CardContent className="safe-padding">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                      {dataset.rating}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {dataset.downloads}
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-primary">{dataset.price}</span>
                </div>
                <Link href={`/datasets/${dataset.id}`}>
                  <Button className="w-full h-11">
                    <Download className="mr-2 h-4 w-4" />
                    Buy for {dataset.price}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/datasets">
            <Button variant="outline" size="lg" className="h-11 bg-transparent">
              View All Datasets
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
