import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { readFile } from "fs/promises"
import { join } from "path"

export async function GET(request: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await params
    const supabase = await createClient()

    // Verify user is authenticated
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Validate download token and get purchase info
    const { data: downloadToken, error: tokenError } = await supabase
      .from("download_tokens")
      .select(`
        id,
        expires_at,
        downloads_remaining,
        purchases!inner (
          id,
          user_id,
          dataset_id,
          datasets!inner (
            title,
            download_filename
          )
        )
      `)
      .eq("token", token)
      .single()

    if (tokenError || !downloadToken) {
      return NextResponse.json({ error: "Invalid download token" }, { status: 404 })
    }

    // Check if token belongs to current user
    if (downloadToken.purchases.user_id !== user.id) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    // Check if token is expired
    if (new Date(downloadToken.expires_at) < new Date()) {
      return NextResponse.json({ error: "Download token expired" }, { status: 410 })
    }

    // Check if downloads remaining
    if (downloadToken.downloads_remaining <= 0) {
      return NextResponse.json({ error: "Download limit exceeded" }, { status: 429 })
    }

    // Get dataset info
    const dataset = downloadToken.purchases.datasets
    const filename = dataset.download_filename

    try {
      // Read file from public directory
      const filePath = join(process.cwd(), "public", "sample-datasets", filename)
      const fileBuffer = await readFile(filePath)

      // Decrement downloads remaining
      await supabase
        .from("download_tokens")
        .update({ downloads_remaining: downloadToken.downloads_remaining - 1 })
        .eq("id", downloadToken.id)

      // Return file with proper headers
      return new NextResponse(fileBuffer, {
        headers: {
          "Content-Type": "application/zip",
          "Content-Disposition": `attachment; filename="${filename}"`,
          "Content-Length": fileBuffer.length.toString(),
        },
      })
    } catch (fileError) {
      console.error("Error reading file:", fileError)
      return NextResponse.json({ error: "File not found" }, { status: 404 })
    }
  } catch (error) {
    console.error("Download error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
