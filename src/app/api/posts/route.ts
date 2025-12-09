import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { PostModel } from "@/models/Post";

export async function GET() {
  await connectDB();

  const posts = await PostModel.find({})
    .populate("author", "name image email")
    .sort({ createdAt: -1 })
    .lean();

  const formatted = posts.map((p: any) => ({
    _id: p._id.toString(),
    content: p.content,
    createdAt: new Date(p.createdAt)
      .toISOString()
      .slice(0, 16)
      .replace("T", " "),
    likes: (p.likes || []).map((x: any) => x.toString()),
    image: p.image || "",
    author: {
      _id: p.author?._id?.toString() || "",
      name: p.author?.name || "Unknown",
      email: p.author?.email || "",
      image: p.author?.image || "",
    },
  }));

  return NextResponse.json(formatted);
}
