import { connectDB } from "@/lib/mongodb";
import { UserModel } from "@/models/User";
import { PostModel } from "@/models/Post";
import { Navbar } from "@/components/Navbar";
import { PostCard, Post } from "@/components/PostCard";

interface ProfilePageProps {
  params: {
    id: string;
  };
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { id } = params;

  await connectDB();

  const userDoc = await UserModel.findById(id).lean();

  if (!userDoc) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-slate-950 flex items-center justify-center">
          <p className="text-sm text-red-400 font-semibold">User not found</p>
        </main>
      </>
    );
  }

  // ✅ User ke posts
  const postsData = await PostModel.find({ author: id })
    .populate("author", "name image email")
    .sort({ createdAt: -1 })
    .lean();

  const posts: Post[] = postsData.map((p: any) => ({
    _id: p._id.toString(),
    content: p.content,
    createdAt: new Date(p.createdAt)
      .toISOString()
      .slice(0, 16)
      .replace("T", " "),
    likes: (p.likes || []).map((x: any) => x.toString()),
    image: p.image || "",
    author: {
      name: p.author?.name || "User",
      email: p.author?.email || "",
      image: p.author?.image || "",
    },
  }));

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 text-white">
        <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
          {/* ✅ Profile Card */}
          <section className=".bg-gradient-to-br from-slate-900/90 to-slate-800/90 border border-slate-700 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center gap-4">
              {userDoc.image && (
                <img
                  src={(userDoc as any).image}
                  alt="profile"
                  className="w-16 h-16 rounded-full object-cover border border-slate-600"
                />
              )}

              <div>
                <h1 className="text-2xl font-bold">{userDoc.name || "User"}</h1>
                <p className="text-sm text-slate-400">{userDoc.email}</p>
              </div>
            </div>
          </section>

          {/* ✅ Posts Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Posts</h2>
              <span className="text-xs text-slate-400">
                {posts.length} Posts
              </span>
            </div>

            {posts.length === 0 ? (
              <p className="text-sm text-slate-400">No posts yet.</p>
            ) : (
              posts.map((post) => <PostCard key={post._id} post={post} />)
            )}
          </section>
        </div>
      </main>
    </>
  );
}
