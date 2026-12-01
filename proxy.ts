import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

// Next.js 16 renamed the middleware file convention to proxy.
export default NextAuth(authConfig).auth;

export const config = {
  // Run on all routes except API routes, static files and Next.js internals.
  matcher: ["/((?!api|_next/static|_next/image|.*\\.(?:png|svg|ico)$).*)"],
};
