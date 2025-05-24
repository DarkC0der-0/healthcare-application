import type { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaAdapter } from "@next-auth/prisma-adapter"
import { prisma } from "@/lib/db"
import { compare } from "bcrypt"
import { auditLog } from "@/lib/audit-logger"

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: "/login",
    signOut: "/login",
    error: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email,
          },
          include: {
            profile: true,
          },
        })

        if (!user) {
          return null
        }

        const isPasswordValid = await compare(credentials.password, user.password)

        if (!isPasswordValid) {
          await auditLog({
            action: "LOGIN_FAILED",
            resource: "User",
            resourceId: user.id,
            details: "Invalid password attempt",
          })
          return null
        }

        await auditLog({
          action: "LOGIN_SUCCESS",
          resource: "User",
          resourceId: user.id,
          details: "User logged in successfully",
        })

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          profileImage: user.profile?.profileImage,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = user.role
        token.profileImage = user.profileImage
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string
        session.user.role = token.role as string
        session.user.profileImage = token.profileImage as string | undefined
      }
      return session
    },
  },
  events: {
    async signOut({ token }) {
      await auditLog({
        action: "LOGOUT",
        resource: "User",
        resourceId: token.id as string,
        details: "User logged out",
      })
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}
