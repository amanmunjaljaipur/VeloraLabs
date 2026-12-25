"use client";

interface SessionDriveVideoProps {
  driveFileId: string;
  title: string;
}

/**
 * Google Drive preview for a paid-course session video.
 * Rendered only on the signed-in session page, after the same access checks
 * that guard the YouTube player.
 */
export function SessionDriveVideo({ driveFileId, title }: SessionDriveVideoProps) {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-border bg-black aspect-video">
      <iframe
        src={`https://drive.google.com/file/d/${encodeURIComponent(driveFileId)}/preview`}
        title={title}
        className="absolute inset-0 h-full w-full border-0"
        allow="autoplay; fullscreen"
        allowFullScreen
      />
    </div>
  );
}
