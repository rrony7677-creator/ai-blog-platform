import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Comment from "@/models/Comment";
import { verifyToken } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const blogId = req.nextUrl.searchParams.get("blogId");
    if (!blogId) {
      return NextResponse.json(
        { success: false, message: "blogId is required" },
        { status: 400 }
      );
    }

    await connectDB();
    const comments = await Comment.find({ blog: blogId })
      .populate("user", "name photoURL")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ success: true, comments });
  } catch (error) {
    console.error("Get comments error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch comments" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, message: "You must be logged in to review" },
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

    const { blogId, rating, comment } = await req.json();

    if (!blogId || !rating || !comment) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    await connectDB();
    const newComment = await Comment.create({
      blog: blogId,
      user: payload.userId,
      rating,
      comment,
    });

    return NextResponse.json({ success: true, comment: newComment }, { status: 201 });
  } catch (error) {
    console.error("Post comment error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to post comment" },
      { status: 500 }
    );
  }
}