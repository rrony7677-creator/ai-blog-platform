import { NextResponse } from "next/server";
import { generateContent } from "@/lib/gemini";

export async function GET() {
  try {
    const result = await generateContent("Write one line about travel blogging.");
    return NextResponse.json({ success: true, result });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed" }, { status: 500 });
  }
}