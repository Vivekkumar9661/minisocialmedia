import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { connectDB } from "./mongodb";
import { UserModel } from "@/models/User";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  session: { strategy: "jwt" },

  callbacks: {
    async signIn({ user }) {
      await connectDB();

      if (!user.email) return false;

      let existing = await UserModel.findOne({ email: user.email });
      if (!existing) {
        await UserModel.create({
          name: user.name,
          email: user.email,
          image: user.image,
        });
      }

      return true;
    },

    async session({ session }) {
      return session;
    },
  },

  pages: {
    signIn: "/auth/signin",
  },
};
