"use client";

import { signIn } from "next-auth/react";
import { LogIn } from "lucide-react";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center .bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-4">
      {/* Glass Card */}
      <div className="w-full max-w-md bg-slate-800/70 backdrop-blur-xl border border-slate-700 rounded-3xl shadow-2xl p-8 space-y-6">
        {/* Logo / Title */}
        <div className="text-center space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Mini Social
          </h1>
          <p className="text-sm text-slate-400">Connect. Share. Like.</p>
        </div>

        {/* Divider */}
        <div className="h-px w-full .bg-gradient-to-r from-transparent via-slate-600 to-transparent" />

        {/* Description */}
        <p className="text-center text-slate-300 text-sm">
          Sign in with your Google account to continue to the platform.
        </p>

        {/* Google Button */}
        <button
          onClick={() => signIn("google")}
          className="group w-full flex items-center justify-center gap-3 rounded-xl px-4 py-3 font-semibold
                     bg-white text-slate-900 transition-all duration-300
                     hover:bg-slate-100 hover:scale-[1.02] active:scale-[0.98]"
        >
          <LogIn className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          Continue with Google
        </button>

        {/* Footer Text */}
        <p className="text-[11px] text-center text-slate-400 leading-relaxed">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
