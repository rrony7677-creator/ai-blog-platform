import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import User from "@/models/User"; // eslint-disable-line @typescript-eslint/no-unused-vars

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await connectDB();

    const blog = await Blog.findByIdAndUpdate(
      id,
      { $inc: { views: 1 } },
   { returnDocument: "after" }
    )
      .populate("author", "name photoURL")
      .lean();

    if (!blog) {
      return NextResponse.json(
        { success: false, message: "Blog not found" },
        { status: 404 }
      );
    }

    const related = await Blog.find({
      category: (blog as any).category,
      _id: { $ne: id },
    })
      .limit(3)
      .lean();

    return NextResponse.json({ success: true, blog, related });
  } catch (error) {
    console.error("Get blog error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch blog" },
      { status: 500 }
    );
  }
}