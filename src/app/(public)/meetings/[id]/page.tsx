import type { Metadata } from "next";
import { Suspense } from "react";
import { z } from "zod";

import { MeetingInfo } from "@/components/meeting-info";
import PrintButton from "@/components/ui/print-button";
import type { SacramentMeeting } from "@/types/meeting.type";
import { getBaseUrl } from "@/utils/base-url.util";
import { formatDate } from "@/utils/data-format.util";
import { notFound } from "next/navigation";

type RouteParams = {
  params: Promise<{ id: string }>;
};

const idSchema = z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().positive());

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { id } = await params;
  const meeting = await fetchMeetingById(id);

  return {
    title: `Meeting Detail - ${formatDate(meeting.date)}`,
  };
}

const fetchMeetingById = async (id: string) => {
  const parsedId = idSchema.safeParse(id);
  if (!parsedId.success) {
    notFound();
  }

  const endpointUrl = `${await getBaseUrl()}/api/meetings/${parsedId.data}`;

  const response = await fetch(endpointUrl);
  if (!response.ok) {
    notFound();
  }

  const meetingDetail: SacramentMeeting = await response.json();
  return meetingDetail;
};

const CurrentMeeting = async ({ params }: RouteParams) => {
  const { id } = await params;
  const meetingDetail = await fetchMeetingById(id);
  return <MeetingInfo meetingDetail={meetingDetail} />;
};

export default function MeetingDetailPage({ params }: RouteParams) {
  return (
    <div className="mx-auto w-full max-w-7xl grow p-6">
      <main className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Meeting Detail</h1>
          <PrintButton />
        </div>
        <Suspense fallback={<div>Loading current meeting...</div>}>
          <CurrentMeeting params={params} />
        </Suspense>
      </main>
    </div>
  );
}
