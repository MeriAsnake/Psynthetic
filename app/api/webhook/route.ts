import { type NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";
import { stripe } from "@/lib/stripe";

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  console.log("🔔 Webhook received");
  const body = await request.text();
  const signature = request.headers.get("stripe-signature")!;
  console.log("📝 Signature:", signature ? "Present" : "Missing");

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, endpointSecret);
  } catch (err) {
    console.error("❌ Webhook signature verification failed:", err);
    console.error(
      "Webhook secret:",
      process.env.STRIPE_WEBHOOK_SECRET ? "Present" : "Missing"
    );
    console.error("Environment:", process.env.NODE_ENV);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  console.log("✅ Webhook signature verified, event type:", event.type);

  // Handle the event
  switch (event.type) {
    case "checkout.session.completed":
      const session = event.data.object as Stripe.Checkout.Session;

      // Parse items to show actual dataset IDs
      const items = session.metadata?.items
        ? JSON.parse(session.metadata.items)
        : [
            {
              dataset_id: Number.parseInt(session.metadata?.datasetId || "0"),
              price: (session.amount_total || 0) / 100,
            },
          ];

      console.log("Payment successful:", {
        sessionId: session.id,
        customerEmail: session.customer_email,
        datasetIds: items.map((item: any) => item.dataset_id),
        userId: session.metadata?.userId,
        amountTotal: session.amount_total,
      });

      try {
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.SUPABASE_SERVICE_ROLE_KEY!,
          { auth: { autoRefreshToken: false, persistSession: false } }
        );
        const userId = session.metadata?.userId;

        // Parse items from metadata (new cart format) or use legacy format
        const items = session.metadata?.items
          ? JSON.parse(session.metadata.items)
          : [
              {
                dataset_id: Number.parseInt(session.metadata?.datasetId || "0"),
                price: (session.amount_total || 0) / 100,
              },
            ];

        // Save each purchase to database
        for (const item of items) {
          try {
            const { data: purchase, error: purchaseError } = await supabase
              .from("purchases")
              .insert({
                user_id: userId,
                dataset_id: item.dataset_id,
                stripe_session_id: session.id,
                amount: Math.round(item.price * 100), // Convert to cents and round
              })
              .select()
              .single();

            if (purchaseError) {
              console.error("Error saving purchase:", purchaseError);
              continue;
            }

            console.log(
              `✅ Saved purchase for dataset ${item.dataset_id}, purchase ID: ${purchase.id}`
            );

            // Create secure download token (valid for 30 days, 5 downloads)
            const downloadToken = crypto.randomUUID();
            const expiresAt = new Date();
            expiresAt.setDate(expiresAt.getDate() + 30);

            await supabase.from("download_tokens").insert({
              purchase_id: purchase.id,
              token: downloadToken,
              expires_at: expiresAt.toISOString(),
              downloads_remaining: 5,
            });
          } catch (error) {
            console.error(
              `❌ Failed to save purchase for dataset ${item.dataset_id}:`,
              error
            );
            continue;
          }
        }

        // Email will be sent client-side on success page
        console.log("Purchase completed, email will be sent client-side");

        console.log(`Saved ${items.length} purchases for user ${userId}`);
      } catch (error) {
        console.error("Error processing webhook:", error);
        return NextResponse.json(
          { error: "Processing error" },
          { status: 500 }
        );
      }

      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  return NextResponse.json({ received: true });
}
