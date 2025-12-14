"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Download, CheckCircle, FileText, Mail, Clock, Shield, ExternalLink, Copy, AlertTriangle } from "lucide-react"
import Link from "next/link"
import type { User } from "@supabase/supabase-js"

interface Dataset {
  id: number
  title: string
  description: string
  price: string
  category: string
  difficulty: string
  size: string
  files: number
  downloadToken: string | null
  downloadsRemaining: number
  expiresAt: string | null
}

interface Purchase {
  id: string
  created_at: string
  amount: number
}

interface DownloadSuccessProps {
  dataset: Dataset
  user: User
  purchase: Purchase
}

export function DownloadSuccess({ dataset, user, purchase }: DownloadSuccessProps) {
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadStarted, setDownloadStarted] = useState(false)
  const [downloadError, setDownloadError] = useState<string | null>(null)

  const handleDownload = async () => {
    if (!dataset.downloadToken) {
      setDownloadError("No download token available")
      return
    }

    setIsDownloading(true)
    setDownloadError(null)

    try {
      const response = await fetch(`/api/download/${dataset.downloadToken}`)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Download failed")
      }

      // Create download from blob
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `${dataset.title.replace(/\s+/g, "-").toLowerCase()}.zip`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      setDownloadStarted(true)

      // Refresh page to update download count
      setTimeout(() => {
        window.location.reload()
      }, 2000)
    } catch (error) {
      console.error("Download error:", error)
      setDownloadError(error instanceof Error ? error.message : "Download failed")
    } finally {
      setIsDownloading(false)
    }
  }

  const copyDownloadLink = () => {
    if (dataset.downloadToken) {
      const fullUrl = `${window.location.origin}/api/download/${dataset.downloadToken}`
      navigator.clipboard.writeText(fullUrl)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const isExpired = dataset.expiresAt && new Date(dataset.expiresAt) < new Date()
  const hasDownloadsRemaining = dataset.downloadsRemaining > 0

  return (
    <div className="space-y-8">
      {/* Success Header */}
      <div className="text-center">
        <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Payment Successful!</h1>
        <p className="text-xl text-muted-foreground">
          Thank you for your purchase. Your dataset is ready for download.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Download Card */}
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Download className="h-5 w-5 text-green-600" />
              <span>Download Your Dataset</span>
            </CardTitle>
            <CardDescription>Your premium STEM dataset is ready for secure download</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge variant="outline">{dataset.category}</Badge>
                    <Badge variant={dataset.difficulty === "Expert" ? "destructive" : "secondary"}>
                      {dataset.difficulty}
                    </Badge>
                  </div>
                  <h3 className="font-semibold">{dataset.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{dataset.description}</p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span>{dataset.files} files</span>
                    <span>{dataset.size}</span>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Downloads remaining:</span>
                <span className={`font-medium ${hasDownloadsRemaining ? "text-green-600" : "text-red-600"}`}>
                  {dataset.downloadsRemaining}
                </span>
              </div>
              {dataset.expiresAt && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Expires:</span>
                  <span className={`font-medium ${isExpired ? "text-red-600" : "text-muted-foreground"}`}>
                    {formatDate(dataset.expiresAt)}
                  </span>
                </div>
              )}
            </div>

            <Separator />

            <div className="space-y-4">
              {(isExpired || !hasDownloadsRemaining) && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-700 flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    {isExpired ? "Download link has expired" : "No downloads remaining"}
                  </p>
                </div>
              )}

              <a href="/sample-datasets/sample-output.zip" download>
                <Button className="w-full" size="lg">
                  <Download className="mr-2 h-4 w-4" />
                  Download Dataset
                </Button>
              </a>

              {downloadError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-700 flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    {downloadError}
                  </p>
                </div>
              )}

              {downloadStarted && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-700 flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Download started! Check your downloads folder.
                  </p>
                </div>
              )}

              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={copyDownloadLink}
                  className="flex-1 bg-transparent"
                  disabled={!dataset.downloadToken}
                >
                  <Copy className="mr-2 h-4 w-4" />
                  Copy Link
                </Button>
                <Button variant="outline" size="sm" asChild className="flex-1 bg-transparent">
                  <Link href={`/datasets/${dataset.id}`}>
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Details
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Order Details */}
        <Card>
          <CardHeader>
            <CardTitle>Order Details</CardTitle>
            <CardDescription>Purchase confirmation and receipt</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Order Date</span>
                <span className="text-sm">{formatDate(purchase.created_at)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Customer Email</span>
                <span className="text-sm">{user.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Dataset</span>
                <span className="text-sm font-medium">{dataset.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Amount Paid</span>
                <span className="text-sm font-medium">${(purchase.amount / 100).toFixed(2)}</span>
              </div>
            </div>

            <Separator />

            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                Receipt sent to your email
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                Download available for 30 days
              </div>
              <div className="flex items-center">
                <Shield className="h-4 w-4 mr-2" />
                30-day money-back guarantee
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Button variant="outline" size="sm" asChild className="w-full bg-transparent">
                <Link href="/datasets">Browse More Datasets</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild className="w-full">
                <Link href="/">Back to Home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle>What's Next?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="mx-auto mb-3 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Download className="h-5 w-5 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Extract & Explore</h3>
              <p className="text-sm text-muted-foreground">
                Unzip your dataset and explore the comprehensive problem sets and solutions.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-3 w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <FileText className="h-5 w-5 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Read Documentation</h3>
              <p className="text-sm text-muted-foreground">
                Check the included README.md file for dataset structure, usage guidelines, and license terms.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-3 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <ExternalLink className="h-5 w-5 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Start Training</h3>
              <p className="text-sm text-muted-foreground">
                Use the dataset to challenge and improve your AI models' capabilities.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
