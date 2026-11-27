import { auth } from "@/auth";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import MeetingCreateForm from "@/components/meeting-create-form";

export const metadata: Metadata = {
  title: "Create Meeting",
};

export default async function NewMeetingPage() {
  await connection();
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl grow flex-col items-center p-6">
      <h1 className="mb-2 text-3xl font-bold">Create Meeting</h1>
      <p className="mb-6 opacity-80">Fill out the form below to create a new sacrament meeting.</p>
      <MeetingCreateForm />
    </div>
  );
}
