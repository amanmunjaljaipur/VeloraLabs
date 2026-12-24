import { createMetadata } from "@/lib/seo";
import { getOptionalSession } from "@/lib/safe-auth";
import { isKidStudioStorageAvailable } from "@/lib/kid-studio/store";
import { isKidStudioAiConfigured } from "@/lib/kid-studio/generate";
import { KidStudioClient } from "@/components/kid-studio/KidStudioClient";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({
  title: "AI Kid Coding Studio",
  description:
    "Private Verlin Labs AI Kid Coding Studio where Classes 6-12 students build games, quizzes, and study apps in plain English.",
  path: "/kid-studio",
  noIndex: true,
});

export default async function KidStudioPage() {
  const session = await getOptionalSession();
  const user = session?.user?.email
    ? {
        name: session.user.name || "Verlin Labs Student",
        email: session.user.email,
      }
    : null;

  return (
    <KidStudioClient
      user={user}
      storageAvailable={isKidStudioStorageAvailable()}
      aiConfigured={isKidStudioAiConfigured()}
    />
  );
}
