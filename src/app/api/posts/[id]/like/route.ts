import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { PostModel } from "@/models/Post";
import { Types } from "mongoose";

interface RouteParams {
  params: {
    id: string;
  };
}

export async function PATCH(
  _req: NextRequest,
  { params }: RouteParams
): Promise<NextResponse> {
  const session = await getServerSession(authOptions);

  // user login check
  if (!session || !(session.user as any)._id) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const userId = new Types.ObjectId((session.user as any)._id);
  const postId = params.id;

  await connectDB();

  const post = await PostModel.findById(postId);

  if (!post) {
    return new NextResponse("Post not found", { status: 404 });
  }

  const hasLiked = post.likes.some((id: any) => id.equals(userId));

  if (hasLiked) {
    post.likes = post.likes.filter((id: any) => !id.equals(userId));
  } else {
    post.likes.push(userId);
  }

  await post.save();

  return NextResponse.json({
    likesCount: post.likes.length,
    liked: !hasLiked,
  });
}
