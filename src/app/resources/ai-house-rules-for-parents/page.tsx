import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { createMetadata, SITE_ORIGIN } from "@/lib/seo";
import Link from "next/link";

const PATH = "/resources/ai-house-rules-for-parents";
const PAGE_URL = `${SITE_ORIGIN}${PATH}`;

export const metadata = createMetadata({
  title: "5 AI House Rules for Parents: Share on WhatsApp",
  absoluteTitle: true,
  description:
    "Five simple AI house rules for parents of Classes 6–12 students, on one mobile-friendly page you can forward to other parents on WhatsApp. Free from Verlin Labs.",
  path: PATH,
  keywords: [
    "AI house rules for parents",
    "AI safety rules for kids",
    "ChatGPT rules for students",
    "AI safety checklist for parents",
  ],
});

/**
 * T33: the 5 AI house rules, using the same wording as the "5 house rules for safe AI use"
 * section of /blog/is-chatgpt-safe-for-students. The short notes echo the printable
 * /resources/ai-safety-checklist-for-parents checklist.
 */
const RULES = [
  {
    title: "Age check first.",
    text: "Follow the tool's age rules and give permission consciously.",
    note: "For example, OpenAI's terms say ChatGPT users must be at least 13, and anyone under 18 needs a parent's or guardian's permission.",
  },
  {
    title: "Nothing personal.",
    text: "No names, school, address, photos or passwords.",
    note: "Family details, bank or OTP details stay out of any chatbot too.",
  },
  {
    title: "Think first, then ask.",
    text: "Try the question yourself before asking AI.",
    note: "Then use AI for a hint, a simpler explanation or a practice quiz, not the final answer.",
  },
  {
    title: "Check before you trust.",
    text: "Verify important answers with the textbook or teacher.",
    note: "AI can make things up and still sound confident, especially with dates, numbers, names and quotes.",
  },
  {
    title: "Be honest.",
    text: "Follow school rules and say when AI helped.",
    note: "Final answers are written in your child's own words.",
  },
];

/** Short, ready-to-forward WhatsApp message for parent groups. */
const SHARE_MESSAGE = [
  "5 AI house rules for our children (Classes 6–12):",
  "",
  "1. Age check first. Follow the tool's age rules and give permission consciously.",
  "2. Nothing personal. No names, school, address, photos or passwords.",
  "3. Think first, then ask. Try the question yourself before asking AI.",
  "4. Check before you trust. Verify important answers with the textbook or teacher.",
  "5. Be honest. Follow school rules and say when AI helped.",
  "",
  "Full page from Verlin Labs, free to share:",
  PAGE_URL,
].join("\n");

// Same wa.me pattern as the T17 share buttons (PR #44): no tracking scripts.
const WHATSAPP_HREF = `https://wa.me/?text=${encodeURIComponent(SHARE_MESSAGE)}`;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function WhatsAppShareButton({ label, marker }: { label: string; marker: string }) {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      data-share="whatsapp"
      data-t33={marker}
      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-[#1ebe5b] sm:w-auto"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      {label}
    </a>
  );
}

export default function AiHouseRulesForParentsPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Resources", href: "/resources" },
    { label: "5 AI house rules for parents" },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} currentPath={PATH} />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="For parents"
        title="5 AI house rules for parents"
        subtitle="A short, friendly list for families with children in Classes 6–12. Read it together, then forward it to other parents on WhatsApp."
        compact
      />

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-2xl space-y-8 px-4 md:px-8">
          <div data-t33="share-top" className="flex flex-col gap-2">
            <WhatsAppShareButton label="Share on WhatsApp" marker="whatsapp-top" />
            <p className="text-sm text-text-secondary">
              Opens WhatsApp with the rules and this page link ready to send to a parent or a parent group.
            </p>
          </div>

          <p className="leading-relaxed text-text-secondary">
            Your child probably already uses AI, maybe to understand a maths sum, write a story, or ask
            &quot;why is the sky blue?&quot;. You do not need to be a tech expert to guide them. A few clear
            rules, agreed together, work better than a ban. Here are five to start with tonight.
          </p>

          <div data-t33="house-rules">
            <h2 className="text-xl font-semibold text-foreground sm:text-2xl">The 5 AI house rules</h2>
            <ol className="mt-4 space-y-3">
              {RULES.map((rule, i) => (
                <li key={rule.title} className="flex gap-3 rounded-2xl border border-border bg-muted/20 p-4 sm:p-5">
                  <span
                    aria-hidden
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-teal/10 text-base font-semibold text-accent-teal"
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-foreground sm:text-lg">
                      <span className="sr-only">{i + 1}. </span>
                      {rule.title}
                    </h3>
                    <p className="mt-1 text-base leading-relaxed text-foreground">{rule.text}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{rule.note}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-text-secondary">
              Want a printable version to keep near the study table? Use the{" "}
              <Link href="/resources/ai-safety-checklist-for-parents" className="font-medium text-teal hover:underline">
                AI safety checklist for parents
              </Link>
              , or read{" "}
              <Link href="/blog/is-chatgpt-safe-for-students" className="font-medium text-teal hover:underline">
                Is ChatGPT safe for students?
              </Link>
              .
            </p>
          </div>

          <div data-t33="share-message" className="rounded-2xl border border-border p-4 sm:p-5">
            <h2 className="text-xl font-semibold text-foreground">Ready-to-forward WhatsApp message</h2>
            <p className="mt-2 text-sm text-text-secondary">
              Tap the button to send it, or copy the text below and paste it into any chat.
            </p>
            <pre className="mt-4 whitespace-pre-wrap break-words rounded-xl bg-muted/30 p-4 font-sans text-[15px] leading-relaxed text-foreground">
              {SHARE_MESSAGE}
            </pre>
            <div className="mt-4">
              <WhatsAppShareButton label="Forward on WhatsApp" marker="whatsapp-message" />
            </div>
          </div>

          <div data-t33="next-steps" className="rounded-2xl border border-accent-teal/20 bg-accent-teal/5 p-5 sm:p-6">
            <h2 className="text-xl font-semibold text-foreground">Help your child learn AI the right way</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
              Verlin Labs teaches AI to students in Classes 6–12 in simple language, with examples kids
              recognise, and a strong focus on safe, honest use. Parents are welcome to join.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link href="/free-session" className="w-full sm:w-auto">
                <Button size="lg" variant="cta" className="w-full whitespace-normal sm:w-auto">
                  Book a free live session
                </Button>
              </Link>
              <Link href="/free-course" className="w-full sm:w-auto">
                <Button size="lg" variant="secondary" className="w-full whitespace-normal sm:w-auto">
                  Try the free AI Basics course
                </Button>
              </Link>
            </div>
          </div>

          <p className="text-sm text-text-secondary">
            More for parents:{" "}
            <Link href="/for-parents" className="text-teal hover:underline">
              AI for your child: a parent&apos;s guide
            </Link>
            {" · "}
            <Link href="/safeguarding" className="text-teal hover:underline">
              Safeguarding and children&apos;s data
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
