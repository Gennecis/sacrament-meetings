import type { Metadata } from "next";
import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import MeetingDetail from "@/components/MeetingDetail";
import PrintButton from "@/components/PrintButton";
import { formatMeetingDate, meetingTypeLabels } from "@/lib/format";
import { getMeetingById } from "@/lib/meetings-db";

/** Cached per request, so the metadata and the page share one query. */
const findMeeting = cache(async (id: string) => (/^\d+$/.test(id) ? getMeetingById(Number(id)) : null));

export async function generateMetadata({ params }: PageProps<"/meetings/[id]">): Promise<Metadata> {
  const { id } = await params;
  const meeting = await findMeeting(id);

  if (!meeting) {
    return {
      title: "Meeting Not Found",
      description: "The requested sacrament meeting could not be found.",
    };
  }

  const type = meetingTypeLabels[meeting.meetingType];
  const date = formatMeetingDate(meeting.date);

  return {
    title: `${type}, ${date}`,
    description: `Riverside Ward ${type.toLowerCase()} program for ${date}, with hymns, prayers, speakers and music.`,
  };
}

export default async function MeetingPage({ params }: PageProps<"/meetings/[id]">) {
  const { id } = await params;
  const meeting = await findMeeting(id);

  if (!meeting) {
    notFound();
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href="/meetings" className="text-sm font-medium text-brand hover:underline">
          &larr; Back to all meetings
        </Link>
        <PrintButton />
      </div>
      <MeetingDetail meeting={meeting} />
    </section>
  );
}
