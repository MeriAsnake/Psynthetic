"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { PageLayout } from "@/components/page-layout";
import { useCart } from "@/lib/cart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Download } from "lucide-react";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { Loading } from "@/components/loading";
import { EmailSender } from "@/components/email-sender";

export default function CheckoutSuccessPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [purchases, setPurchases] = useState<any[]>([]);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { clearCart, items } = useCart();
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/auth/login");
        return;
      }

      setUser(user);
      setLoading(false);

      // Handle PayPal success
      const paypalOrderId = searchParams.get("token");
      if (paypalOrderId && !sessionId) {
        console.log("Processing PayPal purchase, order ID:", paypalOrderId);
        
        // Check if PayPal purchase already exists
        const { data: existingPaypalPurchase } = await supabase
          .from("purchases")
          .select("*")
          .eq("user_id", user.id)
          .eq("paypal_order_id", paypalOrderId);
        
        if (existingPaypalPurchase && existingPaypalPurchase.length > 0) {
          setPurchases(existingPaypalPurchase);
        } else {
          // Save PayPal purchases
          const cartItems = JSON.parse(
            localStorage.getItem("cart-storage") || '{"state":{"items":[]}}'
          );
          const items = cartItems.state?.items || [];

          if (items.length > 0) {
            const newPurchases = [];
            for (const item of items) {
              const { data: purchase, error } = await supabase.from("purchases").insert({
                user_id: user.id,
                dataset_id: item.dataset.id,
                amount: Math.round(item.dataset.priceValue * 100),
                paypal_order_id: paypalOrderId,
              }).select().single();

              if (!error && purchase) {
                newPurchases.push(purchase);
                console.log(`✅ Saved PayPal purchase for dataset ${item.dataset.id}`);
              } else {
                console.error("Error saving PayPal purchase:", error);
              }
            }
            setPurchases(newPurchases);
            clearCart();
          }
        }
      }

      // Clear cart and fetch recent purchases for email
      if (sessionId) {
        clearCart();
        
        // Check if purchases already exist for this session
        const { data: existingPurchases } = await supabase
          .from("purchases")
          .select("*")
          .eq("user_id", user.id)
          .eq("stripe_session_id", sessionId);
        
        if (existingPurchases && existingPurchases.length > 0) {
          setPurchases(existingPurchases);
        } else {
          // Webhook didn't work, save purchases manually
          console.log("Webhook didn't save purchases, saving manually...");
          
          // Get cart items from localStorage
          const cartData = localStorage.getItem("cart-storage");
          if (cartData) {
            const cart = JSON.parse(cartData);
            const cartItems = cart.state?.items || [];
            
            const newPurchases = [];
            for (const item of cartItems) {
              const { data: purchase, error } = await supabase
                .from("purchases")
                .insert({
                  user_id: user.id,
                  dataset_id: item.dataset.id,
                  stripe_session_id: sessionId,
                  amount: Math.round(item.dataset.priceValue * 100),
                })
                .select()
                .single();
              
              if (!error && purchase) {
                newPurchases.push(purchase);
                console.log(`✅ Manually saved purchase for dataset ${item.dataset.id}`);
              } else {
                console.error(`❌ Failed to save purchase:`, error);
              }
            }
            setPurchases(newPurchases);
          }
        }
      }
    };

    checkAuth();
  }, [router, sessionId, clearCart, searchParams]);

  if (loading) {
    return (
      <PageLayout>
        <Loading />
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      {user && purchases.length > 0 && (
        <EmailSender
          userEmail={user.email!}
          items={purchases.map(p => ({ dataset_id: p.dataset_id, price: p.amount / 100 }))}
        />
      )}
      <div className="container py-8 max-w-2xl">
        <div className="text-center mb-8">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Payment Successful!</h1>
          <p className="text-muted-foreground">
            Thank you for your purchase. Your datasets are ready for download.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>What's Next?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span>Payment processed successfully</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span>Receipt sent to your email</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span>Datasets added to your account</span>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4 mt-8">
          <Link href="/profile" className="flex-1">
            <Button className="w-full">
              <Download className="mr-2 h-4 w-4" />
              View My Purchases
            </Button>
          </Link>
          <Link href="/datasets" className="flex-1">
            <Button variant="outline" className="w-full">
              Browse More Datasets
            </Button>
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
