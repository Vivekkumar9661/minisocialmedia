"use client";

import Image from "next/image";
import { useState } from "react";
import { Trash2 } from "lucide-react";

export interface Post {
  _id: string;
  content: string;
  createdAt: string;
  likes: string[];
  image?: string;
  author: {
    name?: string;
    email?: string;
    image?: string;
  };
}

interface PostCardProps {
  post: Post;
  onDeleted?: (id: string) => void;
}

export function PostCard({ post, onDeleted }: PostCardProps) {
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm("Delete this post?")) return;

    try {
      setDeleting(true);
      await fetch(`/api/posts/${post._id}`, { method: "DELETE" });
      if (onDeleted) onDeleted(post._id);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <article className=".bg-gradient-to-br from-slate-900/90 to-slate-800/90 border border-slate-700 rounded-3xl p-5 shadow-lg space-y-4 transition hover:scale-[1.01]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {post.author?.image && (
            <Image
              src={post.author.image}
              alt={post.author.name || "User"}
              width={34}
              height={34}
              className="rounded-full"
            />
          )}
          <div>
            <p className="text-sm font-semibold text-white">
              {post.author?.name}
            </p>
            <p className="text-xs text-slate-400">{post.createdAt}</p>
          </div>
        </div>

        <button
          onClick={handleDelete}
          disabled={deleting}
          className="text-red-400 hover:text-red-500 disabled:opacity-50"
        >
          <Trash2 size={14} />
        </button>
      </div>

      {/* Content */}
      <p className="text-sm text-slate-200 leading-relaxed">{post.content}</p>

      {/* Image */}
      {post.image && (
        <div className="relative w-full h-64 rounded-2xl overflow-hidden border border-slate-700">
          <Image src={post.image} alt="post" fill className="object-cover" />
        </div>
      )}
    </article>
  );
}
