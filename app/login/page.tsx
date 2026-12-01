import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Bishopric sign-in for managing the Riverside Ward sacrament meeting schedule.",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-sm space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-brand">Sign In</h1>
        <p className="mt-1 text-muted">For bishopric members who manage the meeting schedule.</p>
      </div>
      <Suspense fallback={<p role="status">Loading sign-in form...</p>}>
        <LoginForm />
      </Suspense>
    </section>
  );
}
