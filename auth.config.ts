import type { NextAuthConfig } from "next-auth";

/** Pages that manage the schedule: /meetings/new and /meetings/[id]/edit. */
const MANAGE_PATHS = /^\/meetings\/(new|[^/]+\/edit)\/?$/;

/** Settings that are safe to load in proxy.ts: no database or password hashing. */
export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request }) {
      const { nextUrl } = request;
      const isSignedIn = !!auth?.user;

      // Server Actions check the session themselves, so a save after the session ends can keep the form's values.
      if (request.method === "POST" && request.headers.has("next-action")) {
        return true;
      }

      if (MANAGE_PATHS.test(nextUrl.pathname)) {
        return isSignedIn; // false redirects to the login page
      }

      if (isSignedIn && nextUrl.pathname === "/login") {
        return Response.redirect(new URL("/meetings", nextUrl));
      }

      return true;
    },
  },
  providers: [], // added in auth.ts
} satisfies NextAuthConfig;
