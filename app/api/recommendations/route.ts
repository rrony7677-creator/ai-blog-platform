import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { verifyToken } from "@/lib/auth";
import { generateContent } from "@/lib/gemini";

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, message: "Not authenticated" },
        { status: 401 }
      );
    }

    const payload = await verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, message: "Invalid session" },
        { status: 401 }
      );
    }

    await connectDB();

    // Reviews দেওয়া blogs থেকে user-এর interest বোঝা (simple heuristic)
    const allBlogs = await Blog.find().select("title category tags shortDescription").lean();

    if (allBlogs.length < 3) {
      return NextResponse.json({
        success: true,
        recommendations: [],
        message: "Not enough blogs yet to generate recommendations",
      });
    }

    // Gemini কে blog list দিয়ে categories-ভিত্তিক recommendation চাওয়া হচ্ছে
    const blogSummaries = allBlogs
      .map((b: any) => `ID: ${b._id} | Title: ${b.title} | Category: ${b.category}`)
      .join("\n");

    const prompt = `You are a travel blog recommendation engine. Here is a list of available blogs:

${blogSummaries}

Based on variety and popularity of categories, pick 3 blog IDs that would make good recommendations for a general reader interested in travel content. Respond ONLY with a JSON array of blog IDs, like: ["id1", "id2", "id3"]. No explanation, no markdown, just the JSON array.`;

    const aiResponse = await generateContent(prompt);

    let recommendedIds: string[] = [];
    try {
      const cleaned = aiResponse.replace(/```json|```/g, "").trim();
      recommendedIds = JSON.parse(cleaned);
    } catch {
      // AI যদি ঠিকভাবে JSON না দেয়, fallback হিসেবে random 3টা blog দেখাও
      recommendedIds = allBlogs.slice(0, 3).map((b: any) => b._id.toString());
    }

    const recommendations = await Blog.find({ _id: { $in: recommendedIds } }).lean();

    return NextResponse.json({ success: true, recommendations });
  } catch (error) {
    console.error("Recommendation error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to generate recommendations" },
      { status: 500 }
    );
  }
}