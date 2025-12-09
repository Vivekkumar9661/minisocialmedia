import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { UserModel } from "@/models/User";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  await connectDB();

  const user = await UserModel.findById(params.id).lean();

  if (!user) {
    return NextResponse.json(null, { status: 404 });
  }

  return NextResponse.json({
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
    image: user.image,
  });
}
