import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { CONTACT_EMAIL } from "@/lib/brand-email";
import { createMetadata } from "@/lib/seo";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

const PATH = "/safeguarding";

export const metadata = createMetadata({
  title: "Safeguarding and Children's Data",
  description:
    "How Verlin Labs keeps Classes 6–12 students safe in live online AI classes and handles children's data: parental consent, data minimisation, no sale of data, and how to raise a concern.",
  path: PATH,
  keywords: ["safeguarding children online classes", "children's data protection AI classes", "DPDP Act children data"],
});

const safety = [
  "Our live online sessions are supervised by our trainer.",
  "Parents and guardians are welcome to join live sessions and see how we teach.",
  "We teach students what not to share online and with AI tools, and when to trust - and not trust - AI answers.",
  "We ask students not to share personal details in projects, prompts or class activities.",
];

const data = [
  {
    title: "Parental consent",
    text: "Under India's Digital Personal Data Protection Act, 2023, a child is anyone under 18, and a child's personal data needs verifiable consent from a parent or legal guardian. A parent or guardian books on a student's behalf, and by doing so consents to us handling the student's information as described in our Privacy Policy.",
  },
  {
    title: "Only what we need",
    text: "We collect only the information needed to run classes and communicate with parents, such as a name and a parent's contact details. We do not ask students for personal information that is not needed for the class.",
  },
  {
    title: "Used only for classes",
    text: "We use this information only to schedule and run classes, share learning updates and communicate with parents and guardians. We do not use children's data for targeted advertising.",
  },
  {
    title: "Never sold",
    text: "We do not sell personal information, including children's data. Where service providers such as hosting or email help us run our services, they do so under confidentiality and security obligations.",
  },
  {
    title: "Kept safe",
    text: "We use reasonable technical and organisational measures to protect personal information, including HTTPS and access controls.",
  },
  {
    title: "Kept only as long as needed",
    text: "We keep personal information only as long as needed for the purposes described in our Privacy Policy, then delete or anonymise it.",
  },
];

const rights = [
  "See what personal information we hold about your child",
  "Correct or update that information",
  "Ask us to delete it",
  "Withdraw consent at any time",
];

export default function SafeguardingPage() {
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Safeguarding and Children's Data" }];
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} currentPath={PATH} />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="For parents and schools"
        title="Safeguarding and children's data"
        subtitle="How we keep students in Classes 6–12 safe in our live online classes, and how we look after their personal information."
        compact
      />
      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-4xl space-y-12 px-4 md:px-8">
          <p className="leading-relaxed text-text-secondary">
            Verlin Labs teaches AI to school students, so their safety and privacy come first. This page
            explains our approach in plain words. It sits alongside our{" "}
            <Link href="/privacy" className="text-teal hover:underline">
              Privacy Policy
            </Link>
            , which has the full details.
          </p>

          <div>
            <h2 className="text-xl font-semibold text-foreground">Keeping students safe in class</h2>
            <ul className="mt-4 space-y-3">
              {safety.map((s) => (
                <li key={s} className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary md:text-base">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent-teal" aria-hidden />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">How we handle children&apos;s data</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {data.map((d) => (
                <div key={d.title} className="rounded-xl border border-border bg-muted/20 p-5">
                  <h3 className="font-semibold text-foreground">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{d.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">Your rights as a parent or guardian</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary md:text-base">
              As a parent or guardian, you can contact us at any time to:
            </p>
            <ul className="mt-3 space-y-2">
              {rights.map((r) => (
                <li key={r} className="flex items-start gap-2.5 text-sm text-text-secondary md:text-base">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent-teal" aria-hidden />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary md:text-base">
              If you believe we collected a child&apos;s data without a parent&apos;s or guardian&apos;s consent,
              tell us and we will delete it promptly.
            </p>
          </div>

          <div className="rounded-2xl border border-accent-teal/20 bg-accent-teal/5 p-6">
            <h2 className="text-lg font-semibold text-foreground">Questions or concerns</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary md:text-base">
              For any safeguarding concern, or any request about a child&apos;s data, email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal hover:underline">
                {CONTACT_EMAIL}
              </a>{" "}
              or use our{" "}
              <Link href="/contact" className="text-teal hover:underline">
                contact page
              </Link>
              . Schools planning a workshop can also read{" "}
              <Link href="/schools" className="text-teal hover:underline">
                AI workshops for schools
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
