"use client";

import { useCart } from "@/lib/cart";
import { PageLayout } from "@/components/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { allDatasets } from "@/lib/datasets";
import { useRequireAuth } from "@/lib/useRequireAuth";
import { Loading } from "@/components/loading";

export default function CartPage() {
  const { user, loading } = useRequireAuth("/auth/login?returnUrl=/cart");

  const {
    items,
    removeItem,
    clearCart,
    getTotalPrice,
    getTotalItems,
    addItem,
  } = useCart();
  const totalPrice = getTotalPrice();

  const handleBuyAll = () => {
    // Add all datasets to cart that aren't already there
    allDatasets.forEach((dataset) => {
      if (!items.find((item) => item.dataset.id === dataset.id)) {
        addItem(dataset);
      }
    });
  };

  if (loading) {
    return (
      <PageLayout>
        <Loading text="Loading..." />
      </PageLayout>
    );
  }

  if (!user) return null;

  if (items.length === 0) {
    return (
      <PageLayout>
        <div className="container py-8">
          <div className="text-center">
            <ShoppingCart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
            <p className="text-muted-foreground mb-6">
              Add some datasets to get started
            </p>
            <Link href="/datasets">
              <Button>Browse Datasets</Button>
            </Link>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="container py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">
            Shopping Cart ({getTotalItems()} items)
          </h1>
          <Button variant="outline" onClick={clearCart}>
            Clear Cart
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.dataset.id}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">
                        {item.dataset.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-2">
                        {item.dataset.description}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <Badge variant="outline">{item.dataset.category}</Badge>
                        <span>{item.dataset.size}</span>
                        <span>{item.dataset.files} files</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-xl font-bold">
                        {item.dataset.price}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeItem(item.dataset.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal ({getTotalItems()} items)</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
                <Link href="/checkout">
                  <Button className="w-full" size="lg">
                    Proceed to Checkout
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleBuyAll}
                >
                  Add All Datasets ($
                  {allDatasets
                    .reduce((sum, d) => sum + d.priceValue, 0)
                    .toFixed(2)}
                  )
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
