"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Shield, Lock } from "lucide-react"
import { useState } from "react"

interface PaymentMethodsProps {
  onStripePayment: () => void
  onPayPalPayment: () => void
  onGooglePayPayment: () => void
  loading?: boolean
}

export function PaymentMethods({ onStripePayment, onPayPalPayment, onGooglePayPayment, loading }: PaymentMethodsProps) {
  const [selectedMethod, setSelectedMethod] = useState<'stripe' | 'paypal' | 'googlepay' | null>(null)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Lock className="mr-2 h-5 w-5" />
          Secure Payment
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Stripe Payment */}
        <div 
          className={`border rounded-lg p-4 cursor-pointer transition-colors ${
            selectedMethod === 'stripe' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
          }`}
          onClick={() => setSelectedMethod('stripe')}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <CreditCard className="mr-3 h-5 w-5" />
              <span className="font-medium">Credit/Debit Card</span>
            </div>
            <Badge variant="secondary">Recommended</Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Pay securely with Visa, Mastercard, American Express, or other major cards
          </p>
          <Button 
            onClick={onStripePayment}
            disabled={loading}
            className="w-full bg-[#635bff] hover:bg-[#5a54e5]"
          >
            {loading ? "Processing..." : "Pay with Stripe"}
          </Button>
        </div>

        {/* Google Pay Payment */}
        <div 
          className={`border rounded-lg p-4 cursor-pointer transition-colors ${
            selectedMethod === 'googlepay' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
          }`}
          onClick={() => setSelectedMethod('googlepay')}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <div className="mr-3 h-5 w-8 bg-[#4285f4] rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">G</span>
              </div>
              <span className="font-medium">Google Pay</span>
            </div>
            <Badge variant="outline">Fast</Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Pay quickly with your Google account
          </p>
          <Button 
            onClick={onGooglePayPayment}
            disabled={loading}
            className="w-full bg-[#4285f4] hover:bg-[#3367d6] text-white"
          >
            {loading ? "Processing..." : "Pay with Google Pay"}
          </Button>
        </div>

        {/* PayPal Payment - Commented out */}
        {/* <div 
          className={`border rounded-lg p-4 cursor-pointer transition-colors ${
            selectedMethod === 'paypal' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
          }`}
          onClick={() => setSelectedMethod('paypal')}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <div className="mr-3 h-5 w-8 bg-[#0070ba] rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">PP</span>
              </div>
              <span className="font-medium">PayPal</span>
            </div>
            <Badge variant="outline">Popular</Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Pay with your PayPal account or PayPal Credit
          </p>
          <Button 
            onClick={onPayPalPayment}
            disabled={loading}
            variant="outline"
            className="w-full border-[#0070ba] text-[#0070ba] hover:bg-[#0070ba] hover:text-white"
          >
            {loading ? "Processing..." : "Pay with PayPal"}
          </Button>
        </div> */}

        {/* Security Notice */}
        <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground pt-4 border-t">
          <Shield className="h-4 w-4" />
          <span>Your payment information is encrypted and secure</span>
        </div>
      </CardContent>
    </Card>
  )
}