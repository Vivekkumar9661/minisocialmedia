// src/app/page.tsx

export const dynamic = "force-dynamic";
export const revalidate = 0;

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { Navbar } from "@/components/Navbar";
import { PostForm } from "@/components/PostForm";
import { Post } from "@/components/PostCard";
import { PostList } from "@/components/PostList";

async function fetchPosts(): Promise<Post[]> {
  const res = await fetch("http://localhost:3000/api/posts", {
    cache: "no-store",
  });
  if (!res.ok) return [];
  return res.json();
}

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  const posts = await fetchPosts();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 text-white">
        <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
          {session ? (
            <PostForm />
          ) : (
            <p className="text-center text-sm text-slate-300">
              Please login to create posts.
            </p>
          )}

          <PostList initialPosts={posts} />
        </div>
      </main>
    </>
  );
}
