import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  description: "Bishopric tools for planning Riverside Ward sacrament meetings.",
  robots: { index: false },
};

/** Second check after proxy.ts, so nothing here renders without a session. */
async function BishopricOnly({ children }: { children: React.ReactNode }) {
  if (!(await getCurrentUser())) redirect("/login");

  return children;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <p role="status" className="text-muted">
          Loading...
        </p>
      }
    >
      <BishopricOnly>{children}</BishopricOnly>
    </Suspense>
  );
}
