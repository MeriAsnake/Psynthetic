import { type NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

function buildLineItems(items: any[]) {
  return items.map((item) => ({
    price_data: {
      currency: "usd",
      product_data: {
        name: item.title,
        description: "Premium STEM Dataset - Instant Download",
      },
      unit_amount: Math.round(item.price * 100), // dollars → cents
    },
    quantity: item.quantity || 1,
  }));
}

export async function POST(request: NextRequest) {
  try {
    const { items, userId, userEmail } = await request.json();

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: "No items provided for checkout" },
        { status: 400 }
      );
    }

    const lineItems = buildLineItems(items);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${request.nextUrl.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.nextUrl.origin}/checkout`,
      customer_email: userEmail,
      metadata: {
        userId,
        items: JSON.stringify(
          items.map((item: any) => ({
            dataset_id: item.dataset_id,
            price: item.price,
          }))
        ),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error("Error creating checkout session:", error.message || error);
    return NextResponse.json(
      { error: error.message || "Error creating checkout session" },
      { status: 500 }
    );
  }
}
