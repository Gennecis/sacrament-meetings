import NextAuth from "next-auth";
import type { NextFetchEvent, NextRequest } from "next/server";
import { authConfig } from "./auth.config";

type AuthProxy = (request: NextRequest, event: NextFetchEvent) => Promise<Response>;

const authProxy = NextAuth(authConfig).auth as unknown as AuthProxy;

// Next.js 16 renamed the middleware file convention to proxy.
export default async function proxy(request: NextRequest, event: NextFetchEvent) {
  const response = await authProxy(request, event);

  // Auth.js renews the session cookie on every request. A prefetch that finishes after
  // sign-out would put the cookie back, so only signing in and out may set cookies.
  response.headers.delete("set-cookie");
  return response;
}

export const config = {
  // Run on all routes except API routes, static files and Next.js internals.
  matcher: ["/((?!api|_next/static|_next/image|.*\\.(?:png|svg|ico)$).*)"],
};
