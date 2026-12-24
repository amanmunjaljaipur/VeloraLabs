import { NextResponse } from "next/server";
import { getOptionalSession } from "@/lib/safe-auth";
import { isAdminRole } from "@/lib/session-access";
import {
  deleteKidStudioProject,
  getKidStudioProject,
  isKidStudioStorageAvailable,
  isValidProjectId,
  verifyShareToken,
} from "@/lib/kid-studio/store";

export const runtime = "nodejs";

const NOINDEX_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "no-store",
};

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!isValidProjectId(id)) {
    return NextResponse.json(
      { error: "Project not found." },
      { status: 404, headers: NOINDEX_HEADERS }
    );
  }

  if (!isKidStudioStorageAvailable()) {
    return NextResponse.json(
      {
        code: "STORAGE_UNAVAILABLE",
        error: "Project storage is not connected yet.",
      },
      { status: 503, headers: NOINDEX_HEADERS }
    );
  }

  const project = await getKidStudioProject(id);
  if (!project) {
    return NextResponse.json(
      { error: "Project not found." },
      { status: 404, headers: NOINDEX_HEADERS }
    );
  }

  const url = new URL(request.url);
  const shareParam = url.searchParams.get("share");
  const session = await getOptionalSession();
  const viewerEmail = session?.user?.email?.trim().toLowerCase() ?? null;

  const isOwner = Boolean(viewerEmail && viewerEmail === project.ownerEmail.toLowerCase());
  const isAdmin = Boolean(session?.user?.role && isAdminRole(session.user.role));
  const hasShareLink = verifyShareToken(project, shareParam);

  if (!isOwner && !isAdmin && !hasShareLink) {
    return NextResponse.json(
      { error: "This project is private. Sign in as its creator or use the private share link." },
      { status: 403, headers: NOINDEX_HEADERS }
    );
  }

  return NextResponse.json(
    {
      project: {
        id: project.id,
        title: project.title,
        level: project.level,
        html: project.html,
        ownerName: project.ownerName,
        published: project.published,
        updatedAt: project.updatedAt,
      },
    },
    { headers: NOINDEX_HEADERS }
  );
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getOptionalSession();
  const email = session?.user?.email?.trim().toLowerCase();
  if (!email) {
    return NextResponse.json(
      { error: "Please sign in to delete a project." },
      { status: 401, headers: NOINDEX_HEADERS }
    );
  }

  if (!isKidStudioStorageAvailable()) {
    return NextResponse.json(
      { code: "STORAGE_UNAVAILABLE", error: "Project storage is not connected yet." },
      { status: 503, headers: NOINDEX_HEADERS }
    );
  }

  const { id } = await context.params;
  const deleted = await deleteKidStudioProject(id, email);
  if (!deleted) {
    return NextResponse.json(
      { error: "Project not found or you do not have permission to delete it." },
      { status: 404, headers: NOINDEX_HEADERS }
    );
  }

  return NextResponse.json({ deleted: true }, { headers: NOINDEX_HEADERS });
}
