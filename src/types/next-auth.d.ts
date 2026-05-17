import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface User {
    role?: unknown;
  }

  interface Session {
    user?: {
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role?: unknown;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: unknown;
  }
}
