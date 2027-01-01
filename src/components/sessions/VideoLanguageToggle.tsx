"use client";

import { useId, useState, type ReactNode } from "react";

interface VideoLanguageToggleProps {
  hindiDriveFileId?: string;
  title: string;
  /** The default English player. */
  children: ReactNode;
  lazy?: boolean;
}

/** English/Hindi switch. Render only after checking access to the lesson. */
export function VideoLanguageToggle({
  hindiDriveFileId,
  title,
  children,
  lazy = false,
}: VideoLanguageToggleProps) {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const panelId = useId();

  if (!hindiDriveFileId) return <>{children}</>;

  const buttonClass = (selected: boolean) =>
    "rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal " +
    (selected ? "bg-emerald-800 text-white shadow-sm" : "text-foreground hover:bg-muted");

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium text-text-secondary" id={panelId + "-label"}>
          Video language
        </span>
        <div
          role="tablist"
          aria-labelledby={panelId + "-label"}
          className="inline-flex items-center gap-1 rounded-xl border border-border bg-background p-1"
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            const next = language === "en" ? "hi" : "en";
            setLanguage(next);
            document.getElementById(panelId + "-" + next)?.focus();
          }}
        >
          <button
            type="button"
            role="tab"
            id={panelId + "-en"}
            aria-selected={language === "en"}
            aria-controls={panelId}
            tabIndex={language === "en" ? 0 : -1}
            className={buttonClass(language === "en")}
            onClick={() => setLanguage("en")}
          >
            English
          </button>
          <span aria-hidden="true" className="text-text-secondary">|</span>
          <button
            type="button"
            role="tab"
            lang="hi"
            id={panelId + "-hi"}
            aria-selected={language === "hi"}
            aria-controls={panelId}
            tabIndex={language === "hi" ? 0 : -1}
            className={buttonClass(language === "hi")}
            onClick={() => setLanguage("hi")}
          >
            हिंदी (Hindi)
          </button>
        </div>
      </div>
      <div role="tabpanel" id={panelId} aria-labelledby={panelId + "-" + language}>
        {language === "hi" ? (
          <div className="relative w-full overflow-hidden rounded-2xl border border-border bg-black aspect-video">
            <iframe
              key={hindiDriveFileId}
              src={"https://drive.google.com/file/d/" + encodeURIComponent(hindiDriveFileId) + "/preview"}
              title={title + " (Hindi)"}
              className="absolute inset-0 h-full w-full border-0"
              allow="autoplay; fullscreen"
              allowFullScreen
              loading={lazy ? "lazy" : undefined}
            />
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}
