import type { Metadata } from "next";
import Link from "next/link";
import MeetingCard from "@/components/MeetingCard";
import MeetingSearch from "@/components/MeetingSearch";
import Pagination from "@/components/Pagination";
import { getMeetings, getMeetingsTotalPages } from "@/lib/meetings-db";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "All Meetings",
  description: "Browse and search Riverside Ward sacrament meeting programs by speaker, leader or meeting type.",
};

export default async function MeetingsPage(props: { searchParams: Promise<{ query?: string; page?: string }> }) {
  const searchParams = await props.searchParams;
  const query = searchParams.query ?? "";
  const currentPage = Math.max(1, Number(searchParams.page) || 1);

  const [meetings, totalPages, user] = await Promise.all([
    getMeetings(query, currentPage),
    getMeetingsTotalPages(query),
    getCurrentUser(),
  ]);
  const canManage = user !== null;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-brand">All Meetings</h1>
        {canManage && (
          <Link
            href="/meetings/new"
            className="rounded-md bg-brand px-4 py-2 font-semibold text-white hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand print:hidden"
          >
            Create meeting
          </Link>
        )}
      </div>
      <MeetingSearch />
      {meetings.length === 0 ? (
        <p className="text-muted">
          {query ? `No meetings match "${query}".` : "No meetings have been planned yet."}
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {meetings.map((meeting) => (
            <li key={meeting.id}>
              <MeetingCard meeting={meeting} canManage={canManage} />
            </li>
          ))}
        </ul>
      )}
      <Pagination totalPages={totalPages} />
    </section>
  );
}
