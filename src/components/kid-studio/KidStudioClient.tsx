"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Send,
  RotateCcw,
  Download,
  Share2,
  FolderOpen,
  Smartphone,
  Monitor,
  Check,
  Copy,
  Lock,
  Loader2,
  History,
  BookOpen,
  AlertCircle,
  ExternalLink,
  Trash2,
} from "lucide-react";
import {
  DEFAULT_WELCOME_HTML,
  STUDIO_LEVELS,
} from "@/lib/kid-studio/curriculum";
import type {
  GenerateStudioResponse,
  KidStudioProjectSummary,
  StudioChatMessage,
  StudioLevelId,
  StudioMission,
  StudioVersion,
} from "@/lib/kid-studio/types";

interface KidStudioClientProps {
  user: {
    name: string;
    email: string;
  } | null;
  storageAvailable: boolean;
  aiConfigured: boolean;
}

function makeId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function KidStudioClient({
  user,
  storageAvailable,
  aiConfigured,
}: KidStudioClientProps) {
  const [selectedLevel, setSelectedLevel] = useState<StudioLevelId>(1);
  const [showMissions, setShowMissions] = useState<boolean>(true);
  const [showProjects, setShowProjects] = useState<boolean>(false);

  const [projectId, setProjectId] = useState<string | null>(null);
  const [projectTitle, setProjectTitle] = useState<string>("My First Verlin App");
  const [currentHtml, setCurrentHtml] = useState<string>(DEFAULT_WELCOME_HTML);
  const [hasBuiltApp, setHasBuiltApp] = useState<boolean>(false);
  const [iframeKey, setIframeKey] = useState<number>(0);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  const [versions, setVersions] = useState<StudioVersion[]>([]);
  const [messages, setMessages] = useState<StudioChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Welcome to Verlin Labs AI Kid Coding Studio! Pick a mission from Level 1 to Level 4, or type any game, quiz, scoreboard, or study tool idea in plain English. We will build it together step by step.",
      conceptsUsed: ["Plain-English Building", "Live Preview"],
      nextIdeas: [
        "Build a Cricket Super Over scoreboard with 4 and 6 celebrations",
        "Make a 10-question Science quiz with a 50-50 lifeline",
        "Create a 60-second mental maths sprint game",
      ],
    },
  ]);

  const [prompt, setPrompt] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  // Save / Publish state
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Saved projects list (when signed in + storage available)
  const [savedProjects, setSavedProjects] = useState<KidStudioProjectSummary[]>([]);
  const [loadingProjects, setLoadingProjects] = useState<boolean>(false);

  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  // Signature of the chat content last seen; null until the first effect run.
  const lastChatSignatureRef = useRef<string | null>(null);

  const activeLevelObj = useMemo(
    () => STUDIO_LEVELS.find((l) => l.id === selectedLevel) ?? STUDIO_LEVELS[0],
    [selectedLevel]
  );

  // Keep the latest chat message in view by scrolling only the chat panel's own
  // scroll container. Never call scrollIntoView here: it scrolls the whole page
  // and made /kid-studio jump down on load. Skip the initial mount so the page
  // always opens at the top; only scroll after new messages or while building.
  useEffect(() => {
    const signature = `${messages.length}:${messages[messages.length - 1]?.id ?? ""}:${isGenerating ? 1 : 0}`;
    if (lastChatSignatureRef.current === null || lastChatSignatureRef.current === signature) {
      lastChatSignatureRef.current = signature;
      return;
    }
    lastChatSignatureRef.current = signature;
    const container = chatScrollRef.current;
    if (!container) return;
    container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
  }, [messages, isGenerating]);

  async function refreshSavedProjects() {
    if (!user || !storageAvailable) return;
    setLoadingProjects(true);
    try {
      const res = await fetch("/api/kid-studio/projects", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as {
          projects?: KidStudioProjectSummary[];
        };
        setSavedProjects(Array.isArray(data.projects) ? data.projects : []);
      }
    } catch {
      // ignore
    } finally {
      setLoadingProjects(false);
    }
  }

  useEffect(() => {
    if (user && storageAvailable) {
      void refreshSavedProjects();
    }
  }, [user, storageAvailable]);

  async function handleSendPrompt(overridePrompt?: string) {
    const cleanPrompt = (overridePrompt ?? prompt).trim();
    if (!cleanPrompt || isGenerating) return;

    setErrorBanner(null);
    setSaveNotice(null);
    setShowMissions(false);
    if (!overridePrompt) setPrompt("");

    const userMsg: StudioChatMessage = {
      id: makeId(),
      role: "user",
      text: cleanPrompt,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setIsGenerating(true);

    try {
      const res = await fetch("/api/kid-studio/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: cleanPrompt,
          level: selectedLevel,
          currentHtml: hasBuiltApp ? currentHtml : undefined,
          currentTitle: hasBuiltApp ? projectTitle : undefined,
          history: nextHistory
            .filter((m) => m.id !== "welcome")
            .slice(-6)
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await res.json()) as Partial<GenerateStudioResponse> & {
        error?: string;
      };

      if (!res.ok || !data.html) {
        const errMsg =
          data.error ||
          "The AI coding coach could not finish that build. Please try again.";
        setErrorBanner(errMsg);
        setMessages((prev) => [
          ...prev,
          {
            id: makeId(),
            role: "assistant",
            text: errMsg,
          },
        ]);
        return;
      }

      const nextTitle = data.title || projectTitle;
      setProjectTitle(nextTitle);
      setCurrentHtml(data.html);
      setHasBuiltApp(true);
      setIframeKey((k) => k + 1);
      setVersions((prev) => [
        ...prev.slice(-9),
        {
          id: makeId(),
          label: `v${prev.length + 1}: ${cleanPrompt.slice(0, 34)}${cleanPrompt.length > 34 ? "..." : ""}`,
          title: nextTitle,
          html: data.html!,
          createdAt: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);

      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          role: "assistant",
          text:
            data.reply ||
            "Your app is updated in the live preview! Test it out and tell me what to add next.",
          conceptsUsed: data.conceptsUsed,
          nextIdeas: data.nextIdeas,
        },
      ]);
    } catch {
      const errMsg = "Network issue while talking to the AI coach. Please try again.";
      setErrorBanner(errMsg);
      setMessages((prev) => [
        ...prev,
        { id: makeId(), role: "assistant", text: errMsg },
      ]);
    } finally {
      setIsGenerating(false);
    }
  }

  function handlePickMission(mission: StudioMission) {
    setSelectedLevel(mission.level);
    setProjectTitle(mission.title);
    setProjectId(null);
    setShareUrl(null);
    void handleSendPrompt(mission.prompt);
  }

  function handleRestoreVersion(version: StudioVersion) {
    setCurrentHtml(version.html);
    setProjectTitle(version.title);
    setHasBuiltApp(true);
    setIframeKey((k) => k + 1);
  }

  function handleDownloadHtml() {
    const slug = projectTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "verlin-project";
    const blob = new Blob([currentHtml], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${slug}.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  async function handleSaveAndPublish() {
    setSaveNotice(null);
    setErrorBanner(null);

    if (!hasBuiltApp) {
      setSaveNotice("Build an app with the AI coach first, then you can save and publish it.");
      return;
    }

    if (!user) {
      setSaveNotice("Sign in with Google to save your project and get a private share link.");
      return;
    }

    if (!storageAvailable) {
      setSaveNotice(
        "Saving and private share links are not available yet while project storage is being connected. Use Download HTML to keep a copy right now."
      );
      return;
    }

    setIsSaving(true);
    try {
      const res = await fetch("/api/kid-studio/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: projectId ?? undefined,
          title: projectTitle,
          level: selectedLevel,
          html: currentHtml,
          published: true,
        }),
      });
      const data = (await res.json()) as {
        project?: KidStudioProjectSummary;
        sharePath?: string;
        error?: string;
      };
      if (!res.ok || !data.project || !data.sharePath) {
        setSaveNotice(
          data.error || "Saving is not available right now. Please use Download HTML."
        );
        return;
      }

      setProjectId(data.project.id);
      const origin = typeof window !== "undefined" ? window.location.origin : "";
      setShareUrl(`${origin}${data.sharePath}`);
      setSaveNotice("Published! Only you (when signed in) and people with your private link can view it.");
      void refreshSavedProjects();
    } catch {
      setSaveNotice("Could not save right now. You can download the HTML file to keep your work.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleLoadSavedProject(summary: KidStudioProjectSummary) {
    setErrorBanner(null);
    try {
      const res = await fetch(`/api/kid-studio/projects/${summary.id}`, {
        cache: "no-store",
      });
      if (!res.ok) {
        setErrorBanner("Could not open that saved project.");
        return;
      }
      const data = (await res.json()) as {
        project?: {
          id: string;
          title: string;
          level: StudioLevelId;
          html: string;
        };
      };
      if (data.project) {
        setProjectId(data.project.id);
        setProjectTitle(data.project.title);
        setSelectedLevel(data.project.level);
        setCurrentHtml(data.project.html);
        setHasBuiltApp(true);
        setIframeKey((k) => k + 1);
        const origin = typeof window !== "undefined" ? window.location.origin : "";
        setShareUrl(`${origin}${summary.sharePath}`);
        setShowProjects(false);
        setShowMissions(false);
      }
    } catch {
      setErrorBanner("Could not load that project.");
    }
  }

  async function handleDeleteSavedProject(id: string) {
    try {
      const res = await fetch(`/api/kid-studio/projects/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setSavedProjects((prev) => prev.filter((p) => p.id !== id));
        if (projectId === id) {
          setProjectId(null);
          setShareUrl(null);
        }
      }
    } catch {
      // ignore
    }
  }

  function handleCopyShareUrl() {
    if (!shareUrl) return;
    void navigator.clipboard?.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#faf9f4] text-[#101914]">
      {/* Studio Top Bar */}
      <div className="border-b border-[#d8d3bf] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#065f46] text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-base font-semibold text-[#101914] sm:text-lg">
                  AI Kid Coding Studio
                </h1>
                <span className="rounded-full border border-[#a7f3d0] bg-[#ecfdf5] px-2 py-0.5 text-[11px] font-medium text-[#065f46]">
                  Classes 6–12 · Private Beta
                </span>
              </div>
              <p className="text-xs text-[#4a5750]">
                Build real apps, games &amp; quizzes in plain English — no terminal required.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              maxLength={80}
              aria-label="Project title"
              className="w-44 rounded-lg border border-[#d8d3bf] bg-[#faf9f4] px-3 py-1.5 text-sm font-medium text-[#101914] focus:border-[#059669] focus:outline-none sm:w-56"
            />

            <button
              type="button"
              onClick={() => {
                setShowMissions((v) => !v);
                setShowProjects(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d8d3bf] bg-white px-3 py-1.5 text-xs font-medium text-[#101914] hover:bg-[#f2f0e8]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#065f46]" />
              Missions
            </button>

            {user && storageAvailable && (
              <button
                type="button"
                onClick={() => {
                  setShowProjects((v) => !v);
                  setShowMissions(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d8d3bf] bg-white px-3 py-1.5 text-xs font-medium text-[#101914] hover:bg-[#f2f0e8]"
              >
                <FolderOpen className="h-3.5 w-3.5 text-[#065f46]" />
                My Projects ({savedProjects.length})
              </button>
            )}

            <button
              type="button"
              onClick={handleDownloadHtml}
              disabled={!hasBuiltApp}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d8d3bf] bg-white px-3 py-1.5 text-xs font-medium text-[#101914] hover:bg-[#f2f0e8] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              Download HTML
            </button>

            {user ? (
              <button
                type="button"
                onClick={handleSaveAndPublish}
                disabled={isSaving || !storageAvailable}
                title={
                  storageAvailable
                    ? "Save and get a private share link"
                    : "Saving isn't available yet while database storage is being connected"
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#065f46] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#064e3b] disabled:cursor-not-allowed disabled:bg-[#6e7a72]"
              >
                {isSaving ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Share2 className="h-3.5 w-3.5" />
                )}
                {storageAvailable ? "Save & Share Link" : "Saving Unavailable Yet"}
              </button>
            ) : (
              <Link
                href="/login?callbackUrl=/kid-studio"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#065f46] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#064e3b]"
              >
                <Lock className="h-3.5 w-3.5" />
                Sign in to Save &amp; Publish
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Status Notices */}
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6">
        {!storageAvailable && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e6d5a3] bg-[#fdf6e0] px-4 py-2.5 text-xs text-[#6d4c08]">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>
                <strong>Saving &amp; private share links are not available yet</strong> while project
                storage is being connected. You can build, test, and iterate freely right now, and
                use <strong>Download HTML</strong> to keep your project.
              </span>
            </div>
          </div>
        )}

        {!aiConfigured && (
          <div className="mb-3 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-800">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>
              The AI coding coach is not configured in this environment yet.
            </span>
          </div>
        )}

        {saveNotice && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#a7f3d0] bg-[#ecfdf5] px-4 py-2.5 text-xs text-[#065f46]">
            <span>{saveNotice}</span>
            {shareUrl && (
              <div className="flex flex-wrap items-center gap-2">
                <code className="max-w-xs truncate rounded bg-white px-2 py-1 text-[11px] text-[#101914] border border-[#a7f3d0]">
                  {shareUrl}
                </code>
                <button
                  type="button"
                  onClick={handleCopyShareUrl}
                  className="inline-flex items-center gap-1 rounded-md bg-[#065f46] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#064e3b]"
                >
                  {copiedLink ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copiedLink ? "Copied" : "Copy link"}
                </button>
                <a
                  href={shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-[#065f46] bg-white px-2.5 py-1 text-[11px] font-medium text-[#065f46] hover:bg-[#f0fdf4]"
                >
                  Open <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}
          </div>
        )}

        {errorBanner && (
          <div className="mb-3 flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorBanner}</span>
          </div>
        )}
      </div>

      {/* Collapsible 4-Level Learning Path & Missions */}
      {showMissions && (
        <div className="mx-auto max-w-7xl px-4 pb-3 sm:px-6">
          <div className="rounded-2xl border border-[#d8d3bf] bg-white p-4 shadow-sm">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-sm font-semibold text-[#101914]">
                  4-Level Coding Progression (Pick a level &amp; starter mission)
                </h2>
                <p className="text-xs text-[#4a5750]">
                  Start with stories and scoreboards, then move up to quizzes, canvas games, and multi-tab apps.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {STUDIO_LEVELS.map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setSelectedLevel(lvl.id)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                      selectedLevel === lvl.id
                        ? "bg-[#065f46] text-white"
                        : "border border-[#d8d3bf] bg-[#faf9f4] text-[#4a5750] hover:bg-[#f2f0e8]"
                    }`}
                  >
                    {lvl.badge}: {lvl.title.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#4a5750]">
              <span className="font-semibold text-[#101914]">
                {activeLevelObj.badge} — {activeLevelObj.title}:
              </span>
              <span>{activeLevelObj.subtitle}</span>
              <div className="flex flex-wrap gap-1">
                {activeLevelObj.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-[#f2f0e8] px-2 py-0.5 text-[11px] font-medium text-[#1f342c]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {activeLevelObj.missions.map((mission) => (
                <button
                  key={mission.id}
                  type="button"
                  disabled={isGenerating}
                  onClick={() => handlePickMission(mission)}
                  className="group flex flex-col items-start rounded-xl border border-[#ece9dd] bg-[#faf9f4] p-3.5 text-left transition hover:border-[#059669] hover:bg-[#f0fdf4] disabled:opacity-60"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-[#101914] group-hover:text-[#065f46]">
                      {mission.title}
                    </span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-[#065f46] border border-[#d8d3bf]">
                      Build this
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#4a5750]">{mission.summary}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {mission.concepts.map((c) => (
                      <span
                        key={c}
                        className="rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#4a5750] border border-[#ece9dd]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Saved Projects Drawer */}
      {showProjects && user && storageAvailable && (
        <div className="mx-auto max-w-7xl px-4 pb-3 sm:px-6">
          <div className="rounded-2xl border border-[#d8d3bf] bg-white p-4 shadow-sm">
            <h2 className="font-display text-sm font-semibold text-[#101914]">
              Your Saved Projects ({user.email})
            </h2>
            <p className="mb-3 text-xs text-[#4a5750]">
              Only you (when signed in) and people with your private share link can view published projects.
            </p>
            {loadingProjects ? (
              <p className="text-xs text-[#6e7a72]">Loading projects...</p>
            ) : savedProjects.length === 0 ? (
              <p className="text-xs text-[#6e7a72]">
                No saved projects yet. Build something below and click Save &amp; Share Link!
              </p>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {savedProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#ece9dd] bg-[#faf9f4] p-3"
                  >
                    <button
                      type="button"
                      onClick={() => handleLoadSavedProject(proj)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="truncate text-xs font-semibold text-[#101914] hover:text-[#065f46]">
                        {proj.title}
                      </div>
                      <div className="text-[11px] text-[#6e7a72]">
                        Level {proj.level} · {new Date(proj.updatedAt).toLocaleDateString()}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSavedProject(proj.id)}
                      aria-label={`Delete ${proj.title}`}
                      className="rounded-md p-1.5 text-[#6e7a72] hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Split Workspace: Plain-English Coach Chat + Sandboxed Live Preview */}
      <div className="mx-auto grid max-w-7xl gap-4 px-4 pb-8 sm:px-6 lg:grid-cols-12">
        {/* Left: AI Coding Coach Chat */}
        <section className="flex h-[680px] flex-col overflow-hidden rounded-2xl border border-[#d8d3bf] bg-white shadow-sm lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#ece9dd] bg-[#faf9f4] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[#059669]" />
              <span className="text-xs font-semibold text-[#101914]">
                AI Coding Coach · {activeLevelObj.badge}
              </span>
            </div>
            {versions.length > 1 && (
              <div className="flex items-center gap-1.5">
                <History className="h-3.5 w-3.5 text-[#6e7a72]" />
                <select
                  aria-label="Restore an earlier version"
                  onChange={(e) => {
                    const found = versions.find((v) => v.id === e.target.value);
                    if (found) handleRestoreVersion(found);
                  }}
                  defaultValue=""
                  className="rounded-md border border-[#d8d3bf] bg-white px-2 py-0.5 text-[11px] text-[#101914]"
                >
                  <option value="" disabled>
                    Undo / Versions ({versions.length})
                  </option>
                  {versions.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label} ({v.createdAt})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div ref={chatScrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#065f46] text-white"
                      : "border border-[#ece9dd] bg-[#faf9f4] text-[#101914]"
                  }`}
                >
                  {msg.text}
                </div>

                {msg.conceptsUsed && msg.conceptsUsed.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {msg.conceptsUsed.map((concept) => (
                      <span
                        key={concept}
                        className="rounded-full bg-[#ecfdf5] px-2 py-0.5 text-[10px] font-medium text-[#065f46]"
                      >
                        Concept: {concept}
                      </span>
                    ))}
                  </div>
                )}

                {msg.nextIdeas && msg.nextIdeas.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.nextIdeas.map((idea) => (
                      <button
                        key={idea}
                        type="button"
                        disabled={isGenerating}
                        onClick={() => handleSendPrompt(idea)}
                        className="rounded-lg border border-[#d8d3bf] bg-white px-2.5 py-1 text-left text-[11px] font-medium text-[#1f342c] transition hover:border-[#059669] hover:bg-[#f0fdf4] disabled:opacity-50"
                      >
                        + {idea}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isGenerating && (
              <div className="flex items-center gap-2 rounded-2xl border border-[#ece9dd] bg-[#faf9f4] px-3.5 py-2.5 text-xs text-[#4a5750]">
                <Loader2 className="h-4 w-4 animate-spin text-[#059669]" />
                <span>Building your app step by step...</span>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSendPrompt();
            }}
            className="border-t border-[#ece9dd] bg-[#faf9f4] p-3"
          >
            <div className="flex items-end gap-2">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void handleSendPrompt();
                  }
                }}
                rows={2}
                maxLength={1500}
                placeholder={
                  hasBuiltApp
                    ? "Ask for an upgrade (e.g., Add a timer, make 2 difficulty levels, add celebration sounds)..."
                    : "Describe what you want to build in plain English..."
                }
                className="flex-1 resize-none rounded-xl border border-[#d8d3bf] bg-white px-3 py-2 text-sm text-[#101914] placeholder:text-[#8b968f] focus:border-[#059669] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isGenerating || !prompt.trim()}
                aria-label="Send build request"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#065f46] text-white transition hover:bg-[#064e3b] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isGenerating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </div>
            <p className="mt-1.5 text-[11px] text-[#6e7a72]">
              Kid-safe sandbox · Plain English only · Never share phone numbers or passwords.
            </p>
          </form>
        </section>

        {/* Right: Sandboxed Live Preview */}
        <section className="flex h-[680px] flex-col overflow-hidden rounded-2xl border border-[#d8d3bf] bg-white shadow-sm lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece9dd] bg-[#faf9f4] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#101914]">Live Preview</span>
              <span className="rounded bg-[#ece8da] px-1.5 py-0.5 text-[10px] font-medium text-[#4a5750]">
                Sandboxed
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setViewport("desktop")}
                aria-label="Desktop preview"
                className={`rounded-md p-1.5 ${
                  viewport === "desktop"
                    ? "bg-[#065f46] text-white"
                    : "text-[#4a5750] hover:bg-[#ece8da]"
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewport("mobile")}
                aria-label="Mobile preview"
                className={`rounded-md p-1.5 ${
                  viewport === "mobile"
                    ? "bg-[#065f46] text-white"
                    : "text-[#4a5750] hover:bg-[#ece8da]"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIframeKey((k) => k + 1)}
                className="inline-flex items-center gap-1 rounded-md border border-[#d8d3bf] bg-white px-2.5 py-1 text-[11px] font-medium text-[#101914] hover:bg-[#f2f0e8]"
              >
                <RotateCcw className="h-3 w-3" />
                Restart
              </button>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center bg-[#f2f0e8] p-2 sm:p-3">
            <div
              className={`h-full overflow-hidden rounded-xl border border-[#d8d3bf] bg-white shadow-sm transition-all ${
                viewport === "mobile" ? "w-[390px] max-w-full" : "w-full"
              }`}
            >
              <iframe
                key={iframeKey}
                title={projectTitle}
                srcDoc={currentHtml}
                sandbox="allow-scripts"
                referrerPolicy="no-referrer"
                className="h-full w-full border-0 bg-white"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
