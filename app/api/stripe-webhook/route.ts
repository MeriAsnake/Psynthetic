import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@/lib/supabase/server"; // server-side client
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  const sig = req.headers.get("stripe-signature")!;
  const body = await req.text();

  try {
    const event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );

    console.log(event);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;

      const supabase = createClient();

      // Metadata from when you created the session
      const userId = session.metadata?.userId;
      const items = session.metadata?.items
        ? JSON.parse(session.metadata.items)
        : [];

      for (const item of items) {
        await supabase.from("purchases").insert({
          user_id: userId,
          dataset_id: item.dataset_id,
          amount: Math.round(item.price * 100), // store in cents
          stripe_session_id: session.id,
          status: "completed",
        });
      }
    }

    console.log("Webhook received:", event.type);

    return new NextResponse("ok", { status: 200 });
  } catch (err: any) {
    console.error("Webhook error:", err.message);
    return new NextResponse("Webhook error", { status: 400 });
  }
}
