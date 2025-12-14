import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";



export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get("stripe-signature")!;

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!
      );
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;

      // Parse items from metadata
      const items = JSON.parse(session.metadata?.items || "[]");
      const userId = session.metadata?.userId;

      if (userId && items.length > 0) {
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.SUPABASE_SERVICE_ROLE_KEY!,
          { auth: { autoRefreshToken: false, persistSession: false } }
        );

        // Save each purchase to database
        for (const item of items) {
          await supabase.from("purchases").insert({
            user_id: userId,
            dataset_id: item.dataset_id,
            amount: Math.round(item.price * 100), // Convert to cents and round
            stripe_session_id: session.id,
            created_at: new Date().toISOString(),
          });
        }
        const { data: user } = await supabase.auth.getUser(userId);
        if (user.user?.email) {
          const baseUrl =
            process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
            await fetch(`${process.env.NEXT_PUBLIC}`)
          }

        // Email sending disabled for now
        console.log(
          `Purchase completed for user ${userId}, ${items.length} items`
        );

        console.log(`Saved ${items.length} purchases for user ${userId}`);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook error" }, { status: 500 });
  }
}
