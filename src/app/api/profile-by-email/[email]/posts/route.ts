import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { PostModel } from "@/models/Post";
import { UserModel } from "@/models/User";

export async function GET(
  _req: Request,
  { params }: { params: { email: string } }
) {
  await connectDB();

  const email = decodeURIComponent(params.email);

  const user = await UserModel.findOne({ email }).lean();
  if (!user) {
    return NextResponse.json([], { status: 404 });
  }

  const posts = await PostModel.find({ author: user._id })
    .sort({ createdAt: -1 })
    .populate("author", "name image")
    .lean();

  const formatted = posts.map((p: any) => ({
    _id: p._id.toString(),
    content: p.content,
    createdAt: p.createdAt.toISOString(),
    likes: p.likes.map((x: any) => x.toString()),
    image: p.image,
    author: {
      _id: p.author._id.toString(),
      name: p.author.name,
      image: p.author.image,
    },
  }));

  return NextResponse.json(formatted);
}
