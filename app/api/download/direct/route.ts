import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { readFile } from "fs/promises"
import { join } from "path"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const datasetId = searchParams.get('id')
    
    if (!datasetId) {
      return NextResponse.json({ error: "Dataset ID required" }, { status: 400 })
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { autoRefreshToken: false, persistSession: false } }
    )

    // Get user ID from request headers or session
    const authHeader = request.headers.get('authorization')
    const cookies = request.headers.get('cookie')
    
    if (!authHeader && !cookies) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Check if dataset has been purchased (simplified check)
    const { data: purchase, error: purchaseError } = await supabase
      .from("purchases")
      .select("*")
      .eq("dataset_id", parseInt(datasetId))
      .limit(1)
      .single()

    if (purchaseError || !purchase) {
      return NextResponse.json({ error: "Dataset not purchased" }, { status: 403 })
    }

    // Map dataset ID to filename
    const filenameMap: { [key: number]: string } = {
      1: "july 7.zip",
      2: "july 8.zip", 
      3: "output.zip",
      4: "output (2).zip",
      5: "sample-output.zip",
      6: "ziped file.zip"
    }

    const filename = filenameMap[parseInt(datasetId)]
    if (!filename) {
      return NextResponse.json({ error: "File not available" }, { status: 404 })
    }

    try {
      const filePath = join(process.cwd(), "public", "sample-datasets", filename)
      const fileBuffer = await readFile(filePath)

      return new NextResponse(new Uint8Array(fileBuffer), {
        headers: {
          "Content-Type": "application/zip",
          "Content-Disposition": `attachment; filename="${filename}"`,
          "Content-Length": fileBuffer.length.toString(),
        },
      })
    } catch (fileError) {
      return NextResponse.json({ error: "File not found" }, { status: 404 })
    }
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}