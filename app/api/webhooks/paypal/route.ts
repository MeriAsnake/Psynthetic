import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

// Get PayPal access token
async function getPayPalAccessToken() {
  const baseUrl = process.env.PAYPAL_API_URL || "https://api-m.sandbox.paypal.com"
  const response = await fetch(`${baseUrl}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Accept-Language": "en_US",
      Authorization: `Basic ${Buffer.from(
        `${process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
      ).toString("base64")}`,
    },
    body: "grant_type=client_credentials",
  })
  const data = await response.json()
  return data.access_token
}

// Capture PayPal order
async function capturePayPalOrder(orderId: string) {
  const baseUrl = process.env.PAYPAL_API_URL || "https://api-m.sandbox.paypal.com"
  const accessToken = await getPayPalAccessToken()
  
  const response = await fetch(`${baseUrl}/v2/checkout/orders/${orderId}/capture`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
  })
  
  return await response.json()
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    if (body.event_type === "CHECKOUT.ORDER.APPROVED") {
      const order = body.resource
      console.log("PayPal order approved:", order.id)
      
      // Capture the order
      const captureResult = await capturePayPalOrder(order.id)
      
      if (captureResult.status === "COMPLETED") {
        const supabase = await createClient()
        
        // Extract purchase details from the order
        const purchaseUnit = captureResult.purchase_units[0]
        const items = purchaseUnit.items || []
        const totalAmount = parseFloat(purchaseUnit.amount.value) * 100 // Convert to cents
        
        // For PayPal, we need to extract user info from the order
        // This is a simplified approach - you might need to store user mapping
        const payerEmail = captureResult.payer?.email_address
        
        if (payerEmail && items.length > 0) {
          // Get user by email
          const { data: user } = await supabase.auth.admin.listUsers()
          const matchedUser = user.users.find(u => u.email === payerEmail)
          
          if (matchedUser) {
            // Save purchases to database
            for (const item of items) {
              await supabase.from("purchases").insert({
                user_id: matchedUser.id,
                dataset_id: parseInt(item.sku || "1"), // Assuming sku contains dataset_id
                amount: parseFloat(item.unit_amount.value) * 100,
                paypal_order_id: order.id,
                created_at: new Date().toISOString()
              })
            }
            
            // Send email notification
            const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
            await fetch(`${baseUrl}/api/send-email`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                email: payerEmail,
                items: items.map(item => ({
                  dataset_id: parseInt(item.sku || "1"),
                  price: parseFloat(item.unit_amount.value)
                }))
              })
            })
            
            console.log(`Saved PayPal purchases for user ${matchedUser.id}`)
          }
        }
      }
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("PayPal webhook error:", error)
    return NextResponse.json({ error: "Webhook error" }, { status: 500 })
  }
}