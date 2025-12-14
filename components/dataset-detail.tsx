"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Download, Star, Users, FileText, Calendar, Shield, CheckCircle, ShoppingCart } from "lucide-react"
import { useCart } from "@/lib/cart"
import { toast } from "sonner"
import { useState, useEffect } from "react"

import type { Dataset } from "@/lib/datasets"

interface DatasetDetailProps {
  dataset: Dataset
}

export function DatasetDetail({ dataset }: DatasetDetailProps) {
  const { addItem, isInCart } = useCart()
  const [mounted, setMounted] = useState(false)
  const inCart = mounted ? isInCart(dataset.id) : false

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleAddToCart = () => {
    addItem(dataset)
    toast.success("Added to cart!", {
      action: {
        label: "View Cart",
        onClick: () => window.location.href = "/cart"
      }
    })
  }

  return (
    <div className="py-8">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Badge variant="outline">{dataset.category}</Badge>
                <Badge variant={dataset.difficulty === "Expert" ? "destructive" : "secondary"}>
                  {dataset.difficulty}
                </Badge>
              </div>
              <h1 className="text-4xl font-bold tracking-tight mb-4">{dataset.title}</h1>
              <p className="text-xl text-muted-foreground mb-6">{dataset.description}</p>

              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                  {dataset.rating} rating
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {dataset.downloads} downloads
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  Updated {dataset.lastUpdated}
                </div>
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold mb-4">About This Dataset</h2>
              <div className="prose prose-slate max-w-none">
                {dataset.longDescription?.split("\n\n").map((paragraph, index) => (
                  <p key={index} className="mb-4 text-muted-foreground leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Sample Problems */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Sample Problems</h2>
              <div className="space-y-3">
                {dataset.sampleProblems?.map((problem, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-muted/30 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-sm font-mono">{problem}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Tags</h2>
              <div className="flex flex-wrap gap-2">
                {dataset.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-3xl font-bold text-primary">{dataset.price}</CardTitle>
                  <Badge variant="secondary">One-time purchase</Badge>
                </div>
                <CardDescription>Instant download after payment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center">
                    <FileText className="h-4 w-4 mr-2 text-muted-foreground" />
                    {dataset.files} files
                  </div>
                  <div className="flex items-center">
                    <Download className="h-4 w-4 mr-2 text-muted-foreground" />
                    {dataset.size}
                  </div>
                </div>

                {inCart ? (
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full" size="lg" disabled>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      In Cart
                    </Button>
                    <Link href="/cart">
                      <Button className="w-full" size="lg">
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        View Cart
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <Button onClick={handleAddToCart} className="w-full" size="lg">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                )}

                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Shield className="h-4 w-4 mr-2" />
                    Secure payment with Stripe
                  </div>
                  <div className="flex items-center">
                    <Download className="h-4 w-4 mr-2" />
                    Instant download access
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    30-day money-back guarantee
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
