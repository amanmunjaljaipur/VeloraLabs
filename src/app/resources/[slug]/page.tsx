import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { PrintButton } from "@/components/ui/PrintButton";
import { getResourceDownload, getResourceDownloadSlugs } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { LearningResourceJsonLd } from "@/components/seo/LearningResourceJsonLd";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ShareButtons } from "@/components/sections/ShareButtons";
import { buildFaqPageJsonLd, type FaqSchemaItem } from "@/lib/faq-schema";
import { SITE_ORIGIN } from "@/lib/seo";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";

const CHECKLIST_SLUG = "ai-safety-checklist-for-parents";

/** VL-40 T31: parent FAQ for the checklist, shown on the page and as FAQPage JSON-LD. */
const CHECKLIST_FAQ: FaqSchemaItem[] = [
  {
    question: "Is ChatGPT safe for kids?",
    answer:
      "It can be, when your child is old enough under the tool's own rules, knows what not to share, checks answers before trusting them, and talks to you about how they use it. This checklist turns those habits into simple steps you can tick off together.",
  },
  {
    question: "How old does my child need to be to use ChatGPT?",
    answer:
      "Always check each tool's own terms. For example, OpenAI's terms say ChatGPT users must be at least 13, and anyone under 18 needs a parent's or guardian's permission. If your child is below a tool's minimum age, they should use AI only with a parent or teacher.",
  },
  {
    question: "What should my child never share with an AI tool?",
    answer:
      "Their full name, school name, address, phone number, passwords, photos of themselves or friends, and family details such as where you live, travel plans, bank or OTP details. A chatbot is not a friend or a counsellor, so worries should go to a trusted adult first.",
  },
  {
    question: "How can I print this checklist or save it as a PDF?",
    answer:
      "Tap the Print checklist / Save as PDF button. On a phone, choose Save as PDF or Print from the share or print options. On a computer, choose your printer or Save as PDF. You can stick the printed checklist near the study table and revisit it every few months.",
  },
];

export function generateStaticParams() {
  return getResourceDownloadSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = await getResourceDownload(slug);
  if (!resource) return { title: "Not Found" };

  const fm = resource.frontmatter;
  const title = fm.seoTitle || fm.title || "Resource";
  const description =
    fm.description || fm.subtitle || "Verlin Labs learner resource";
  const keywords = fm.keywords
    ? fm.keywords.split(",").map((k) => k.trim()).filter(Boolean)
    : undefined;

  return createMetadata({
    title,
    description,
    path: `/resources/${slug}`,
    keywords,
  });
}

export default async function ResourceDownloadPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = await getResourceDownload(slug);
  if (!resource) notFound();

  const title = resource.frontmatter.title as string;
  const subtitle = resource.frontmatter.subtitle as string;
  const downloadLabel =
    (resource.frontmatter.downloadLabel as string) || "Print / Save as PDF";

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Resources", href: "/resources" },
    { label: title },
  ];
  const isChecklist = slug === CHECKLIST_SLUG;

  return (
    <>
      <LearningResourceJsonLd name={title} description={subtitle} path={`/resources/${slug}`} />
      <BreadcrumbJsonLd items={breadcrumbs} currentPath={`/resources/${slug}`} />
      <PageHeader
        breadcrumbs={breadcrumbs}
        title={title}
        subtitle={subtitle}
        compact
        align="center"
      >
        {isChecklist ? (
          <div data-vl40="t31-checklist-demo" className="mx-auto mb-5 flex max-w-xl flex-col items-center gap-2">
            <ButtonLink href="/free-session" variant="cta" size="lg" className="w-full whitespace-normal sm:w-auto">
              Book a free live demo for you and your child
              <ArrowRight className="h-4 w-4 shrink-0" />
            </ButtonLink>
          </div>
        ) : null}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <PrintButton label={downloadLabel} prominent={isChecklist} />
          <Link href="/resources">
            <Button variant="secondary" size="md" className="print:hidden">
              ← All resources
            </Button>
          </Link>
        </div>
        {isChecklist ? (
          <div data-vl40="t17-checklist-share-top" className="mt-5 flex justify-center print:hidden">
            <ShareButtons url={`/resources/${CHECKLIST_SLUG}`} title={title} className="items-center" />
          </div>
        ) : null}
      </PageHeader>
      {isChecklist ? (
        <p
          data-vl40="t31-print-hint"
          className="mx-auto -mt-2 mb-6 max-w-3xl px-4 text-center text-sm text-text-secondary print:hidden md:px-8"
        >
          Tap <span className="font-medium text-foreground">Print checklist / Save as PDF</span> above. On a phone,
          choose <span className="font-medium text-foreground">Save as PDF</span>, or print it.
        </p>
      ) : null}
      {isChecklist ? (
        <p
          data-t33="checklist-whatsapp-link"
          className="mx-auto -mt-2 mb-6 max-w-3xl px-4 text-center text-sm text-text-secondary print:hidden md:px-8"
        >
          Want to share these rules with other parents? Open our{" "}
          <Link href="/resources/ai-house-rules-for-parents" className="font-medium text-teal hover:underline">
            5 AI house rules for parents
          </Link>
          , a short page made to forward on WhatsApp.
        </p>
      ) : null}
      <section className="pb-16 md:pb-24 print:pb-8">
        <div
          className="prose-verlin resource-prose mx-auto max-w-3xl px-4 md:px-8"
          dangerouslySetInnerHTML={{ __html: resource.html }}
        />
        {isChecklist ? (
          <div className="mx-auto mt-12 max-w-3xl px-4 md:px-8">
            <div data-vl40="t31-checklist-faq">
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify(
                    buildFaqPageJsonLd(CHECKLIST_FAQ, `/resources/${CHECKLIST_SLUG}`, SITE_ORIGIN)
                  ),
                }}
              />
              <h2 className="text-2xl font-semibold text-foreground">Questions parents ask</h2>
              <div className="mt-5 space-y-4">
                {CHECKLIST_FAQ.map((item) => (
                  <div key={item.question} className="rounded-xl border border-border bg-muted/20 px-5 py-4">
                    <h3 className="font-medium text-foreground">{item.question}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div
              data-vl40="t31-checklist-print-bottom"
              className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-border p-5 text-center print:hidden"
            >
              <p className="font-medium text-foreground">Keep this checklist handy</p>
              <PrintButton label={downloadLabel} prominent />
              <ShareButtons url={`/resources/${CHECKLIST_SLUG}`} title={title} className="items-center" />
              <p className="text-sm text-text-secondary">
                Want the full explanation? Read{" "}
                <Link href="/blog/is-chatgpt-safe-for-students" className="font-medium text-teal hover:underline">
                  Is ChatGPT safe for students? A parent&apos;s guide
                </Link>
                .
              </p>
            </div>
          </div>
        ) : null}
      </section>
    </>
  );
}