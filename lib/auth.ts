import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { prisma } from "@/lib/prisma"
import { Role } from "@prisma/client"

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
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
        
        try {
          const user = await prisma.user.findUnique({
            where: { email: credentials.email },
          });

          if (user && user.password === credentials.password) {
             return {
                 id: user.id,
                 email: user.email,
                 name: user.name,
                 role: user.role,
             }
          }
        } catch (e) {
          // Ignore DB errors
        }

        // Mock Users
        if (credentials.email === "admin@marsana.com" && credentials.password === "admin") {
            return { id: "mock-admin", email: "admin@marsana.com", name: "Admin User", role: Role.ADMIN }
        }
        if (credentials.email === "sales@marsana.com" && credentials.password === "sales") {
            return { id: "mock-sales", email: "sales@marsana.com", name: "Sales Rep", role: Role.SALES }
        }
        if (credentials.email === "procurement@marsana.com" && credentials.password === "procurement") {
            return { id: "mock-procurement", email: "procurement@marsana.com", name: "Procurement Officer", role: Role.PROCUREMENT }
        }
        if (credentials.email === "finance@marsana.com" && credentials.password === "finance") {
            return { id: "mock-finance", email: "finance@marsana.com", name: "Finance Manager", role: Role.FINANCE }
        }
        if (credentials.email === "ceo@marsana.com" && credentials.password === "ceo") {
            return { id: "mock-ceo", email: "ceo@marsana.com", name: "CEO", role: Role.CEO }
        }
        
        return null
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (token && session.user) {
        (session.user as any).role = token.role;
        (session.user as any).id = token.id;
      }
      return session
    },
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
        token.id = user.id;
      }
      return token
    },
  },
}
