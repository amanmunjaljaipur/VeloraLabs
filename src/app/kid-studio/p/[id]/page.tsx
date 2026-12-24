import Link from "next/link";
import { createMetadata } from "@/lib/seo";
import { getOptionalSession } from "@/lib/safe-auth";
import { isAdminRole } from "@/lib/session-access";
import {
  getKidStudioProject,
  isKidStudioStorageAvailable,
  isValidProjectId,
  verifyShareToken,
} from "@/lib/kid-studio/store";
import { Lock, Sparkles, AlertCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({
  title: "Private Student Project",
  description:
    "Private student project built in the Verlin Labs AI Kid Coding Studio.",
  path: "/kid-studio/p",
  noIndex: true,
});

export default async function PublishedKidProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ share?: string }>;
}) {
  const { id } = await params;
  const { share } = await searchParams;

  if (!isKidStudioStorageAvailable()) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fdf6e0] text-[#a16207]">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h1 className="font-display text-2xl font-semibold text-[#101914]">
          Published projects are not available yet
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#4a5750]">
          Project storage is still being connected. You can still build and test apps in the
          Verlin Labs AI Kid Coding Studio right now.
        </p>
        <Link
          href="/kid-studio"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#065f46] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#064e3b]"
        >
          <Sparkles className="h-4 w-4" />
          Open Kid Coding Studio
        </Link>
      </div>
    );
  }

  const project = isValidProjectId(id) ? await getKidStudioProject(id) : null;
  if (!project) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2f0e8] text-[#4a5750]">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="font-display text-2xl font-semibold text-[#101914]">
          Project not found
        </h1>
        <p className="mt-2 text-sm text-[#4a5750]">
          This link may have been removed or typed incorrectly. Ask the student for their latest
          private share link.
        </p>
      </div>
    );
  }

  const session = await getOptionalSession();
  const viewerEmail = session?.user?.email?.trim().toLowerCase() ?? null;
  const isOwner = Boolean(viewerEmail && viewerEmail === project.ownerEmail.toLowerCase());
  const isAdmin = Boolean(session?.user?.role && isAdminRole(session.user.role));
  const hasValidShareLink = verifyShareToken(project, share);

  if (!isOwner && !isAdmin && !hasValidShareLink) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ecfdf5] text-[#065f46]">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="font-display text-2xl font-semibold text-[#101914]">
          Private Student Project
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#4a5750]">
          This project is private and not listed on the public website. Sign in as its creator or
          open the full private share link from the student to view it.
        </p>
        <Link
          href={`/login?callbackUrl=/kid-studio/p/${encodeURIComponent(id)}`}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#065f46] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#064e3b]"
        >
          <Lock className="h-4 w-4" />
          Sign in to view
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-[#faf9f4]">
      <div className="border-b border-[#d8d3bf] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-base font-semibold text-[#101914] sm:text-lg">
                {project.title}
              </h1>
              <span className="rounded-full border border-[#a7f3d0] bg-[#ecfdf5] px-2 py-0.5 text-[11px] font-medium text-[#065f46]">
                Level {project.level}
              </span>
            </div>
            <p className="text-xs text-[#4a5750]">
              Built by {project.ownerName} in Verlin Labs AI Kid Coding Studio · Private share link
            </p>
          </div>
          <Link
            href="/kid-studio"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#065f46] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#065f46] hover:bg-[#ecfdf5]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Build your own
          </Link>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col p-3 sm:p-5">
        <div className="min-h-[680px] flex-1 overflow-hidden rounded-2xl border border-[#d8d3bf] bg-white shadow-sm">
          <iframe
            title={project.title}
            srcDoc={project.html}
            sandbox="allow-scripts"
            referrerPolicy="no-referrer"
            className="h-full min-h-[680px] w-full border-0 bg-white"
          />
        </div>
      </div>
    </div>
  );
}
