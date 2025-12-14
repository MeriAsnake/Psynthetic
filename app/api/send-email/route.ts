import { type NextRequest, NextResponse } from "next/server"
import { sendReceiptEmail } from "@/lib/email"
import { allDatasets } from "@/lib/datasets"

export async function POST(request: NextRequest) {
  try {
    const { email, items } = await request.json()
    
    for (const item of items) {
      const dataset = allDatasets.find(d => d.id === item.dataset_id)
      if (dataset) {
        await sendReceiptEmail(email, dataset, {
          amount: item.price * 100,
          created_at: new Date().toISOString()
        })
      }
    }
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Email sending error:", error)
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
  }
}