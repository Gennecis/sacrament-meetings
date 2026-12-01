import Link from "next/link";
import { getCurrentUser } from "@/lib/session";
import SignOutButton from "./SignOutButton";

/** Shows who is signed in, or a sign-in link for everyone else. */
export default async function BishopricBar() {
  const user = await getCurrentUser();

  return (
    <div className="border-b border-line bg-accent text-sm text-brand print:hidden">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-end gap-4 px-4 py-2">
        {user ? (
          <>
            <p>Signed in as {user.name}</p>
            <SignOutButton />
          </>
        ) : (
          <Link
            href="/login"
            className="font-medium underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Bishopric sign in
          </Link>
        )}
      </div>
    </div>
  );
}
