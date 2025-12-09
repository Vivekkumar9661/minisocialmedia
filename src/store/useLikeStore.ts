"use client";

import { create } from "zustand";

interface LikeState {
  likedPostIds: Set<string>;
  toggleLikeLocal: (postId: string) => void;
  setLikedPosts: (ids: string[]) => void;
}

export const useLikeStore = create<LikeState>((set) => ({
  likedPostIds: new Set<string>(),
  setLikedPosts: (ids) =>
    set(() => ({
      likedPostIds: new Set(ids),
    })),
  toggleLikeLocal: (postId) =>
    set((state) => {
      const next = new Set(state.likedPostIds);
      if (next.has(postId)) {
        next.delete(postId);
      } else {
        next.add(postId);
      }
      return { likedPostIds: next };
    }),
}));
