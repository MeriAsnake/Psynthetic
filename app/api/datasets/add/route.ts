import { type NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
 try {
  return NextResponse.json({ success: true });
 } catch (error) {
  console.error("Faild to add dataset ", error);
  return NextResponse.json({ error: "Failed to add dataset" }, { status: 500 });
 }
}
