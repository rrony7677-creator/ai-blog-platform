import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import ChatHistory from "@/models/ChatHistory";
import { verifyToken } from "@/lib/auth";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);

export async function POST(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) {
    return new Response(JSON.stringify({ success: false, message: "Not authenticated" }), {
      status: 401,
    });
  }

  const payload = await verifyToken(token);
  if (!payload) {
    return new Response(JSON.stringify({ success: false, message: "Invalid session" }), {
      status: 401,
    });
  }

  const { message } = await req.json();

  await connectDB();
  let chat = await ChatHistory.findOne({ user: payload.userId });
  if (!chat) {
    chat = await ChatHistory.create({ user: payload.userId, messages: [] });
  }

  // পুরনো context নিয়ে prompt বানানো (max last 6 message)
  const recentHistory = chat.messages.slice(-6);
  const contextText = recentHistory
    .map((m: any) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
    .join("\n");

  const systemPrompt = `You are the AI assistant for InkMind, a travel blogging platform. Help users navigate the site, understand features (writing blogs, exploring by category, reviews, AI recommendations), and answer travel-related questions. Keep answers concise and friendly.

Conversation so far:
${contextText}

User: ${message}
Assistant:`;

  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
  const result = await model.generateContentStream(systemPrompt);

  const encoder = new TextEncoder();
  let fullReply = "";

  const stream = new ReadableStream({
    async start(controller) {
      for await (const chunk of result.stream) {
        const text = chunk.text();
        fullReply += text;
        controller.enqueue(encoder.encode(text));
      }

      // Stream শেষে DB তে save করা
      chat.messages.push({ role: "user", content: message, timestamp: new Date() });
      chat.messages.push({ role: "assistant", content: fullReply, timestamp: new Date() });
      await chat.save();

      controller.close();
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}