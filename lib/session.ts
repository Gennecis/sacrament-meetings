import { cache } from "react";
import { connection } from "next/server";
import { auth } from "@/auth";

/** The signed-in bishopric member, or null. For Server Components; cached per request. */
export const getCurrentUser = cache(async () => {
  // Wait for the request, because reading the session cannot be prerendered.
  await connection();

  const session = await auth();
  return session?.user ?? null;
});
