import { type NextRequest, NextResponse } from "next/server";

// Get PayPal access token
async function getPayPalAccessToken() {
  const baseUrl =
    process.env.PAYPAL_API_URL || "https://api-m.sandbox.paypal.com";
  const response = await fetch(`${baseUrl}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Accept-Language": "en_US",
      Authorization: `Basic ${Buffer.from(
        `${process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
      ).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  const data = await response.json();
  console.log("PayPal Auth Response:", data);
  return data.access_token;
}

export async function POST(request: NextRequest) {
  try {
    const { items } = await request.json();

    const totalAmount = items.reduce(
      (sum: number, item: any) => sum + item.price,
      0
    );

    const baseUrl =
      process.env.PAYPAL_API_URL || "https://api-m.sandbox.paypal.com";
    const accessToken = await getPayPalAccessToken();

    const order = {
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: {
            currency_code: "USD",
            value: totalAmount.toFixed(2),
            breakdown: {
              item_total: {
                currency_code: "USD",
                value: totalAmount.toFixed(2),
              },
            },
          },
          items: items.map((item: any) => ({
            name: item.title,
            unit_amount: {
              currency_code: "USD",
              value: item.price.toFixed(2),
            },
            quantity: "1",
            sku: item.dataset_id.toString(),
          })),
        },
      ],
      application_context: {
        return_url: `${request.nextUrl.origin}/checkout/success`,
        cancel_url: `${request.nextUrl.origin}/checkout`,
      },
    };

    const response = await fetch(`${baseUrl}/v2/checkout/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(order),
    });

    const orderData = await response.json();
    console.log("PayPal Response:", orderData);

    if (orderData.id) {
      const approvalUrl = orderData.links.find(
        (link: any) => link.rel === "approve"
      )?.href;
      return NextResponse.json({ id: orderData.id, approvalUrl });
    } else {
      console.error("PayPal Error Details:", orderData);
      throw new Error(
        `Failed to create PayPal order: ${JSON.stringify(orderData)}`
      );
    }
  } catch (error) {
    console.error("Error creating PayPal order:", error);
    return NextResponse.json(
      { error: "Error creating PayPal order" },
      { status: 500 }
    );
  }
}
