"use client";

import { useState } from "react";
import { PostCard, Post } from "./PostCard";

export function PostList({ initialPosts }: { initialPosts: Post[] }) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  function handleDeleted(id: string) {
    setPosts((prev) => prev.filter((p) => p._id !== id));
  }

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Latest Posts</h2>
        <span className="text-xs text-slate-400">{posts.length} Posts</span>
      </div>

      {posts.length === 0 ? (
        <p className="text-sm text-slate-400">
          No posts yet. Be the first one!
        </p>
      ) : (
        posts.map((post) => (
          <PostCard key={post._id} post={post} onDeleted={handleDeleted} />
        ))
      )}
    </section>
  );
}
