import { Card } from "@/components/ui/Card";
import { Video } from "lucide-react";

/**
 * Video slot for a lesson. Shows the YouTube player when an id is set in
 * FREE_COURSE_VIDEO_URLS (src/lib/free-course/data.ts), otherwise "Video coming soon".
 */
export function LessonVideo({ youtubeId, title }: { youtubeId: string | null; title: string }) {
  if (!youtubeId) {
    return (
      <Card className="flex aspect-video flex-col items-center justify-center gap-2 border-dashed bg-muted/30 p-6 text-center">
        <Video className="h-8 w-8 text-text-secondary" aria-hidden />
        <p className="font-semibold text-foreground">Video coming soon</p>
        <p className="max-w-sm text-sm text-text-secondary">
          A short talking-head video for this lesson is on its way. The full lesson is below, so you can start reading now.
        </p>
      </Card>
    );
  }
  return (
    <div className="aspect-video overflow-hidden rounded-xl border border-border bg-black">
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
        title={`${title} - video`}
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
