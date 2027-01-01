import { prepareSessionMedia } from "@/lib/session-media";
import { auth } from "@/auth";
import { SessionDocumentsLearner } from "@/components/sessions/SessionDocumentsLearner";
import { SessionDriveVideo } from "@/components/sessions/SessionDriveVideo";
import { SessionResourcesAdmin } from "@/components/sessions/SessionResourcesAdmin";
import { SessionVideoComments } from "@/components/sessions/SessionVideoComments";
import { SessionVideoPlayer } from "@/components/sessions/SessionVideoPlayer";
import { VideoLanguageToggle } from "@/components/sessions/VideoLanguageToggle";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { isDayCompleted } from "@/lib/course-progress";
import { isEnrolledLearner } from "@/lib/enrollment";
import { getSessionDocuments } from "@/lib/session-documents";
import { canAccessSession } from "@/lib/session-access-grants";
import { isAdminRole } from "@/lib/session-access";
import { getSessionMeta, getSessionVideo } from "@/lib/session-videos";
import { getVideoProgress } from "@/lib/video-progress";
import { Lock, Video } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

const audienceLabels = {
  students: "School Students",
  engineers: "College Engineers",
  professionals: "Product Managers",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}): Promise<Metadata> {
  const { sessionId } = await params;
  const meta = getSessionMeta(sessionId);
  if (!meta) return { title: "Session Not Found" };
  return {
    title: `Day ${meta.day}: ${meta.title}`,
    description: meta.description,
  };
}

export default async function SessionPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = await params;
  const meta = getSessionMeta(sessionId);
  if (!meta) notFound();

  await prepareSessionMedia();
  const authSession = await auth();
  const video = getSessionVideo(sessionId);
  const isAdmin = authSession?.user ? isAdminRole(authSession.user.role) : false;
  const documents = getSessionDocuments(sessionId, { learnersOnly: !isAdmin });

  if (!authSession?.user) {
    redirect(`/login?callbackUrl=/sessions/${sessionId}`);
  }

  const hasAccess = canAccessSession(
    authSession.user.email,
    authSession.user.role,
    sessionId
  );
  const videoProgress =
    hasAccess && authSession.user.email
      ? getVideoProgress(authSession.user.email, sessionId)
      : null;
  const reviewMode =
    hasAccess && authSession.user.email
      ? isDayCompleted(authSession.user.email, meta.day)
      : false;
  const isEnrolled = isEnrolledLearner(authSession.user.email, authSession.user.role);
  const courseBackHref = meta.courseBackHref
    ? meta.courseBackHref
    : isEnrolled
      ? "/my-course"
      : `/courses/${meta.audience}#curriculum`;
  const courseBackLabel = meta.courseBackLabel
    ? meta.courseBackLabel
    : isEnrolled
      ? "My Course"
      : `${audienceLabels[meta.audience]} course`;
  const hasPlayableVideo = Boolean(video?.driveFileId?.trim() || video?.youtubeId?.trim());
  const adminDocuments = isAdmin ? getSessionDocuments(sessionId) : documents;

  return (
    <div className="pb-16 md:pb-24">
      <section className="border-b border-border bg-muted/30 py-10 md:py-14">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <Link
            href={courseBackHref}
            className="text-sm font-medium text-teal hover:underline"
          >
            ← Back to {courseBackLabel}
          </Link>
          <p className="mt-4 text-sm font-medium text-teal">{meta.phaseTitle}</p>
          <h1 className="mt-2 text-3xl md:text-4xl font-semibold text-foreground">
            Day {meta.day}: {meta.title}
          </h1>
          <p className="mt-4 text-text-secondary leading-relaxed">{meta.description}</p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 md:px-8 pt-10 space-y-8">
        {isAdmin && (
          <SessionResourcesAdmin
            sessionId={sessionId}
            initialVideoUrl={video?.youtubeUrl ?? ""}
            videoId={video?.youtubeId}
            driveFileId={video?.driveFileId}
            hindiDriveFileId={video?.hindiDriveFileId}
            initialDocuments={adminDocuments}
            title={meta.title}
          />
        )}

        {!isAdmin && !hasAccess && (
          <Card className="text-center py-12">
            <Lock className="mx-auto h-10 w-10 text-text-secondary" />
            <h2 className="mt-4 text-lg font-semibold text-foreground">Access restricted</h2>
            <p className="mt-2 text-sm text-text-secondary max-w-md mx-auto">
              This lesson is only available to learners who have been granted access to this module.
              Contact your instructor if you believe you should have access.
            </p>
          </Card>
        )}

        {!isAdmin && hasAccess && documents.length > 0 && (
          <SessionDocumentsLearner documents={documents} />
        )}

        {!isAdmin && hasAccess && hasPlayableVideo && video && (
          <div className="space-y-10">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Video className="h-5 w-5 text-teal" />
                <h2 className="text-lg font-semibold text-foreground">Training video</h2>
              </div>
              <VideoLanguageToggle
                key={sessionId}
                hindiDriveFileId={video.hindiDriveFileId}
                title={meta.title}
              >
                {video.driveFileId?.trim() ? (
                  <SessionDriveVideo driveFileId={video.driveFileId.trim()} title={meta.title} />
                ) : video.youtubeId?.trim() ? (
                  <SessionVideoPlayer
                    sessionId={sessionId}
                    videoId={video.youtubeId.trim()}
                    title={meta.title}
                    initialWatchedSeconds={videoProgress?.watchedSeconds}
                    initialDurationSeconds={videoProgress?.durationSeconds}
                    initialPercent={videoProgress?.percent}
                    reviewMode={reviewMode}
                  />
                ) : null}
              </VideoLanguageToggle>
            </div>
            <SessionVideoComments sessionId={sessionId} />
          </div>
        )}

        {isAdmin && hasPlayableVideo && video && <SessionVideoComments sessionId={sessionId} />}

        {!isAdmin && hasAccess && !hasPlayableVideo && (
          <Card className="text-center py-12">
            <Video className="mx-auto h-10 w-10 text-text-secondary" />
            <h2 className="mt-4 text-lg font-semibold text-foreground">Video coming soon</h2>
            <p className="mt-2 text-sm text-text-secondary max-w-md mx-auto">
              {documents.length > 0
                ? "The training video for this lesson will appear here shortly. You can still use the training documents above."
                : "The training video for this session is being linked and will appear here shortly."}
            </p>
          </Card>
        )}

        {hasAccess && meta.courseSlug === "ai-builders" && (
          <Card className="space-y-4">
            <h2 className="text-lg font-semibold text-foreground">Session Plan &amp; Hands-On Build</h2>
            {meta.outcome && (
              <p className="text-sm text-text-secondary">
                <strong className="text-foreground">Learning outcome:</strong> {meta.outcome}
              </p>
            )}
            {meta.anchor && (
              <p className="text-sm text-text-secondary">
                <strong className="text-foreground">Anchor example:</strong> {meta.anchor}
              </p>
            )}
            {meta.handsOnBuild && (
              <p className="text-sm text-text-secondary">
                <strong className="text-foreground">Hands-on build:</strong> {meta.handsOnBuild}
              </p>
            )}
            {meta.homework && (
              <p className="text-sm text-text-secondary">
                <strong className="text-foreground">Homework challenge:</strong> {meta.homework}
              </p>
            )}
            <div className="pt-2">
              <Link href="/kid-studio">
                <Button size="sm" variant="secondary">Open AI Kid Coding Studio</Button>
              </Link>
            </div>
          </Card>
        )}

        {sessionId === "students-day-8" && (
          <Card className="border-teal/40 bg-teal/5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal">
              Next Step After AI Explorers
            </p>
            <h2 className="text-lg font-semibold text-foreground">
              Continue to Level 2: AI Builders — Create Real Projects with AI
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Ready to go deeper? In our 8-session follow-on course for Classes 6–12, you will
              train a real classifier, master 4-step prompt chains, vibe code 5 interactive apps in
              AI Kid Coding Studio, and present a 3-minute Demo Day portfolio. Pricing announced soon.
            </p>
            <div className="pt-1">
              <Link href="/courses/ai-builders">
                <Button size="sm">Explore AI Builders (Level 2)</Button>
              </Link>
            </div>
          </Card>
        )}

        {!isAdmin && (
          <div className="pt-4">
            <Link href={courseBackHref}>
              <Button variant="secondary">
                {isEnrolled ? "Back to My Course" : "View full curriculum"}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}