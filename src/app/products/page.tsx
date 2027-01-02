import { SCHOOLS_ONLY } from "@/lib/tracks";
import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { SiteExploreLinks } from "@/components/layout/SiteExploreLinks";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { staticPageMetadata } from "@/lib/page-metadata";
import { getActiveCourseTracks, getResourceDownloadsIndex } from "@/lib/content";
import { getIntroPricing } from "@/lib/pricing";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { ArrowRight, Check, GraduationCap } from "lucide-react";
import Link from "next/link";

export const metadata = staticPageMetadata("products", "/products");

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Products" }];

interface Bundle {
  slug: string;
  icon: typeof GraduationCap;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  includes: string[];
  price: string;
  originalPrice?: string;
  href: string;
  ctaLabel: string;
}

export default function ProductsPage() {
  const tracks = getActiveCourseTracks();
  const studentTrack = tracks.find((t) => t.slug === "students")!;
  const resources = getResourceDownloadsIndex();

  const studentPricing = getIntroPricing(studentTrack.course.price);

  const bundles: Bundle[] = [
    {
      slug: "student-bundle",
      icon: GraduationCap,
      eyebrow: "Student bundle",
      title: "AI Explorers Starter Pack",
      description:
        "Everything a school student (Classes 6-12) needs to start using AI safely and confidently - the free session plus the full 8-day program.",
      image: "/images/audience-students-illustration-v2.jpg",
      imageAlt: "School student AI bundle illustration",
      includes: [
        "Free 2-hour intro session",
        `${studentTrack.course.duration} live program`,
        "Safe, supervised AI tool use",
        "Hands-on mini projects + showcase",
      ],
      price: studentPricing.current,
      originalPrice: studentPricing.original,
      href: "/courses/students",
      ctaLabel: "View student bundle",
    },
  ];
  const visibleBundles = bundles;

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} currentPath="/products" />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="Products"
        title="Packaged offerings, built on mental models"
        subtitle={
          "The same clarity-first curriculum, packaged for school students in Classes 6-12."
        }
        compact
      />

      <section className="section-y pt-0">
        <div className="container-verlin">
          <div className="grid gap-6 md:grid-cols-2">
            {visibleBundles.map((bundle) => {
              const Icon = bundle.icon;
              return (
                <Card
                  key={bundle.slug}
                  id={bundle.slug}
                  hover
                  variant="glass"
                  className="flex h-full flex-col overflow-hidden p-0 scroll-mt-24"
                >
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-accent-teal/5 via-background to-bg-light/40">
                    <OptimizedImage
                      src={bundle.image}
                      alt={bundle.imageAlt}
                      fill
                      className="object-contain p-6 transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 500px"
                    />
                    <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-card/90 text-accent-teal shadow-sm backdrop-blur-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <p className="text-xs font-medium uppercase tracking-wider text-teal">
                      {bundle.eyebrow}
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-foreground">{bundle.title}</h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                      {bundle.description}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {bundle.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-text-secondary">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                      <div>
                        <span className="text-2xl font-bold tabular-nums tracking-tight text-teal">
                          {bundle.price}
                        </span>
                      </div>
                      <ButtonLink href={bundle.href} size="sm" variant="cta">
                        {bundle.ctaLabel}
                      </ButtonLink>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {resources.length > 0 && (
        <section className="section-y bg-muted/30">
          <div className="container-verlin">
            <SectionHeader
              eyebrow="Also included"
              title="Free downloadable resources"
              subtitle="Worksheets, cheat sheets, and glossaries that pair with every bundle above - free, no enrollment required."
              className="mb-8"
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {resources.slice(0, 6).map((resource) => (
                <Link key={resource.slug} href={`/resources/${resource.slug}`} className="group block">
                  <Card hover className="flex h-full flex-col p-5">
                    <h3 className="text-sm font-semibold text-foreground group-hover:text-teal">
                      {resource.title}
                    </h3>
                    {resource.subtitle && (
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-text-secondary">
                        {resource.subtitle}
                      </p>
                    )}
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-teal">
                      {resource.downloadLabel ?? "Download"}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Card>
                </Link>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link href="/resources" className="text-sm font-medium text-teal hover:underline">
                Browse all resources →
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="section-y">
        <div className="container-verlin">
          <SectionHeader
            eyebrow="See full pricing"
            title="Compare every plan side by side"
            subtitle={
              SCHOOLS_ONLY
                ? "The free session, the student course and school enquiries - all on one page."
                : "Free trial, per-track pricing, and enterprise plans - all on one page."
            }
            className="mb-8"
          />
          <div className="text-center">
            <ButtonLink href="/pricing" size="lg" variant="cta" className="shadow-glow-amber">
              View pricing
            </ButtonLink>
          </div>
        </div>
      </section>

      <SiteExploreLinks section="programs" title="Explore programs" limit={4} />
    </>
  );
}
