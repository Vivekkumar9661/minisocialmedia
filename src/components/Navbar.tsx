"use client";

import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";

export function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="sticky top-0 z-20 w-full backdrop-blur bg-slate-900/80 border-b border-slate-700">
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-bold text-white tracking-wide">
          Mini Social
        </Link>

        <div className="flex items-center gap-3">
          {session && (
            <span className="text-xs text-slate-300">{session.user?.name}</span>
          )}

          {session ? (
            <button
              onClick={() => signOut()}
              className="bg-red-500 hover:bg-red-400 text-white text-xs px-3 py-1 rounded-full"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => signIn("google")}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-4 py-1 rounded-full"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
