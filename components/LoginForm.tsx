"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { authenticate } from "@/lib/actions";

const inputClass =
  "w-full rounded-md border border-line bg-white px-3 py-2 text-ink focus:border-brand focus:outline-2 focus:outline-brand";

export default function LoginForm() {
  const callbackUrl = useSearchParams().get("callbackUrl") ?? "/meetings";
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="email" className="mb-1 block font-semibold text-ink">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="username" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="password" className="mb-1 block font-semibold text-ink">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          minLength={6}
          required
          className={inputClass}
        />
      </div>
      <input type="hidden" name="redirectTo" value={callbackUrl} />
      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-brand px-4 py-2 font-semibold text-white hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60"
      >
        {isPending ? "Signing in..." : "Sign in"}
      </button>
      {errorMessage && (
        <p role="alert" className="text-sm text-red-700">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
