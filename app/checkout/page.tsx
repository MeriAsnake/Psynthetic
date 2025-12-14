"use client";

import { Loading } from "@/components/loading";
import { PageLayout } from "@/components/page-layout";
import { PaymentMethods } from "@/components/payment-methods";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/lib/cart";
import { getDatasetById } from "@/lib/datasets";
import { useRequireAuth } from "@/lib/useRequireAuth";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const { items, getTotalPrice } = useCart();

  const { user, loading } = useRequireAuth("/auth/login");

  // Check if this is a single dataset checkout
  const datasetId = searchParams.get("dataset");
  const singleDataset = datasetId ? getDatasetById(Number(datasetId)) : null;

  // Determine what we're checking out
  const checkoutItems = singleDataset
    ? [{ dataset: singleDataset, quantity: 1 }]
    : items;

  const totalPrice = singleDataset ? singleDataset.priceValue : getTotalPrice();

  const [paymentLoading, setPaymentLoading] = useState(false);

  const handleStripeCheckout = async () => {
    if (!user) return;
    setPaymentLoading(true);
    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: checkoutItems.map((item) => ({
            dataset_id: item.dataset.id,
            price: item.dataset.priceValue,
            title: item.dataset.title,
            quantity: item.quantity || 1,
          })),
          userId: user?.id, // Make sure webhook can read this
          userEmail: user?.email, // Stripe will send receipt here
        }),
      });

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error("Payment error:", error);
    } finally {
      setPaymentLoading(false);
    }
  };

  const handleGooglePayCheckout = async () => {
    if (!user) return;
    setPaymentLoading(true);
    try {
      // Use Stripe for Google Pay processing
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: checkoutItems.map((item) => ({
            dataset_id: item.dataset.id,
            price: item.dataset.priceValue,
            title: item.dataset.title,
            quantity: item.quantity || 1,
          })),
          userId: user?.id,
          userEmail: user?.email,
          paymentMethod: 'google_pay'
        }),
      });

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error("Google Pay error:", error);
    } finally {
      setPaymentLoading(false);
    }
  };

  // const handlePayPalCheckout = async () => {
  //   setPaymentLoading(true);
  //   try {
  //     const response = await fetch("/api/create-paypal-order", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({
  //         items: checkoutItems.map((item) => ({
  //           dataset_id: item.dataset.id,
  //           price: item.dataset.priceValue,
  //           title: item.dataset.title,
  //         })),
  //       }),
  //     });

  //     const data = await response.json();
  //     if (data.approvalUrl) {
  //       window.location.href = data.approvalUrl;
  //     } else {
  //       console.error("No approval URL received");
  //     }
  //   } catch (error) {
  //     console.error("PayPal error:", error);
  //   } finally {
  //     setPaymentLoading(false);
  //   }
  // };

  if (loading) {
    return (
      <PageLayout>
        <Loading />
      </PageLayout>
    );
  }



  const backUrl = singleDataset ? `/datasets/${singleDataset.id}` : "/cart";
  const backText = singleDataset ? "Back to Dataset" : "Back to Cart";

  return (
    <PageLayout>
      <div className="container py-8 max-w-4xl">
        <div className="mb-6">
          <Link
            href={backUrl}
            className="flex items-center text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {backText}
          </Link>
        </div>

        <h1 className="text-3xl font-bold mb-8">
          {singleDataset ? "Complete Purchase" : "Checkout"}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {checkoutItems.map((item) => (
                  <div
                    key={item.dataset.id}
                    className="flex justify-between items-center"
                  >
                    <div>
                      <p className="font-medium">{item.dataset.title}</p>
                      <Badge variant="outline" className="text-xs">
                        {item.dataset.category}
                      </Badge>
                    </div>
                    <span className="font-semibold">{item.dataset.price}</span>
                  </div>
                ))}
                <div className="border-t pt-4">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <PaymentMethods
              onStripePayment={handleStripeCheckout}
              onPayPalPayment={() => {}} // PayPal commented out
              onGooglePayPayment={handleGooglePayCheckout}
              loading={paymentLoading}
            />
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
