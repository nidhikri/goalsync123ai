import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

const demoUsers = [
  { id: "employee", name: "Ananya Rao", email: "employee@goalsync.ai", role: "EMPLOYEE", password: "Password123" },
  { id: "manager", name: "Rohan Sen", email: "manager@goalsync.ai", role: "MANAGER", password: "Password123" },
  { id: "admin", name: "Meera Iyer", email: "admin@goalsync.ai", role: "ADMIN", password: "Password123" }
] as const;

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {}
      },
      authorize: async (credentials) => {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;
        const user = demoUsers.find(
          (item) => item.email === parsed.data.email && item.password === parsed.data.password
        );
        if (!user) return null;
        return { id: user.id, name: user.name, email: user.email, role: user.role };
      }
    })
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) token.role = "role" in user ? user.role : "EMPLOYEE";
      return token;
    },
    session({ session, token }) {
      if (session.user) session.user.role = token.role;
      return session;
    }
  }
});
