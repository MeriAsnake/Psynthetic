"use client";

import { Loading } from "@/components/loading";
import { PageLayout } from "@/components/page-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/lib/cart";
import { useRequireAuth } from "@/lib/useRequireAuth";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CartCheckoutPage() {
  const { user, loading } = useRequireAuth();
  const router = useRouter();
  const { items, getTotalPrice } = useCart();
  const totalPrice = getTotalPrice();

  const handleStripeCheckout = async () => {
    const response = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((item) => ({
          dataset_id: item.dataset.id,
          price: item.dataset.priceValue,
          title: item.dataset.title,
        })),
        user_id: user?.id,
      }),
    });

    const { url } = await response.json();
    if (url) {
      window.location.href = url;
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <Loading text="Authenticating...." />
      </PageLayout>
    );
  }

  if (!user) return null;

  if (items.length === 0) {
    router.push("/cart");
    return null;
  }

  return (
    <PageLayout>
      <div className="container py-8 max-w-4xl">
        <div className="mb-6">
          <Link
            href="/cart"
            className="flex items-center text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Cart
          </Link>
        </div>

        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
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
            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleStripeCheckout}
                >
                  Pay with Stripe
                </Button>

                <Button variant="outline" className="w-full" size="lg" disabled>
                  PayPal (Coming Soon)
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Secure payment processing. Your card details are never stored
                  on our servers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
