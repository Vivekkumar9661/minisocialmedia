"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, Send } from "lucide-react";

export function PostForm() {
  const [content, setContent] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function uploadImage() {
    if (!image) return "";

    const formData = new FormData();
    formData.append("file", image);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    return data.url;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!content.trim() && !image) return;

    try {
      setLoading(true);

      const imageUrl = await uploadImage();

      await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content,
          image: imageUrl || "",
        }),
      });

      setContent("");
      setImage(null);
      router.refresh();
    } catch (err) {
      console.error("Post error:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative .bg-gradient-to-br from-slate-900/90 to-slate-800/90 border border-slate-700 rounded-3xl p-5 shadow-xl backdrop-blur-md space-y-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">Create a Post</h3>
        <span className="text-[11px] text-slate-400">Share something new</span>
      </div>

      {/* Textarea */}
      <textarea
        className="w-full min-h-[90px] resize-none rounded-xl bg-slate-900/80 border border-slate-700 px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        placeholder="What's on your mind?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {/* Image Preview */}
      {image && (
        <div className="relative w-full h-40 rounded-xl overflow-hidden border border-slate-700">
          <img
            src={URL.createObjectURL(image)}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={() => setImage(null)}
            className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded hover:bg-black"
          >
            ✕
          </button>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between">
        {/* File Upload */}
        <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-indigo-400 hover:text-indigo-300">
          <ImagePlus size={16} />
          Add Image
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />
        </label>

        {/* Post Button */}
        <button
          disabled={loading}
          className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold px-4 py-2 rounded-full transition"
        >
          {loading ? "Posting..." : "Post"}
          <Send size={14} />
        </button>
      </div>
    </form>
  );
}
