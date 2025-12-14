"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { FileText, Download, CreditCard, Shield } from "lucide-react"
import { useRouter } from "next/navigation"
import type { User } from "@supabase/supabase-js"

interface Dataset {
  id: number
  title: string
  description: string
  price: string
  priceAmount: number
  category: string
  difficulty: string
  size: string
  files: number
}

interface CheckoutFormProps {
  dataset: Dataset
  user: User
}

export function CheckoutForm({ dataset, user }: CheckoutFormProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const router = useRouter()

  const handlePayment = async () => {
    setIsProcessing(true)

    try {
      // Create checkout session
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          datasetId: dataset.id,
          userId: user.id,
          userEmail: user.email,
        }),
      })

      const { url } = await response.json()

      if (url) {
        // Redirect to Stripe Checkout
        window.location.href = url
      }
    } catch (error) {
      console.error("Payment error:", error)
      setIsProcessing(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Order Summary */}
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
            <CardDescription>Review your purchase details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <Badge variant="outline">{dataset.category}</Badge>
                  <Badge variant={dataset.difficulty === "Expert" ? "destructive" : "secondary"}>
                    {dataset.difficulty}
                  </Badge>
                </div>
                <h3 className="font-semibold text-lg">{dataset.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">{dataset.description}</p>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>{dataset.files} files</span>
                  <span>{dataset.size}</span>
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Dataset Price</span>
                <span>{dataset.price}</span>
              </div>
              <div className="flex justify-between">
                <span>Processing Fee</span>
                <span>$0.00</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>{dataset.price}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Form */}
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Payment Details</CardTitle>
            <CardDescription>Secure payment powered by Stripe</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Email</label>
                <div className="mt-1 p-3 bg-muted rounded-md text-sm">{user.email}</div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4" />
                <span>Your payment information is secure and encrypted</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Download className="h-4 w-4" />
                <span>Instant access after successful payment</span>
              </div>
            </div>

            <Button onClick={handlePayment} className="w-full" size="lg" disabled={isProcessing}>
              <CreditCard className="mr-2 h-4 w-4" />
              {isProcessing ? "Processing..." : `Pay ${dataset.price}`}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              By completing this purchase, you agree to our Terms of Service and Privacy Policy. You will be redirected
              to Stripe for secure payment processing.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
