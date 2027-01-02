import type { NextConfig } from "next";
import { TESTIMONIALS_ENABLED, TESTIMONIAL_PAGES, inactiveTrackPages, inactiveTrackRedirects } from "./src/lib/tracks";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Avatar Studio Train needs mic + camera on this origin. Empty () blocks getUserMedia entirely.
  { key: "Permissions-Policy", value: "camera=(self), microphone=(self), geolocation=()" },
];

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  serverExternalPackages: ["@xenova/transformers", "onnxruntime-node"],
  outputFileTracingIncludes: {
    "/*": ["./content/**/*"],
    "/my-course/ncert-assets/[classNum]/[chapterId]/[file]": ["./ncert-packs/**/*"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // OptimizedImage uses 58 (lazy) / 60 (avatars) / 75 (default/above-fold)
    qualities: [58, 60, 75, 90],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/videos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // Hidden tracks (see src/lib/tracks.ts): keep them out of search results while redirected.
      ...(TESTIMONIALS_ENABLED ? [] : TESTIMONIAL_PAGES).map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      })),
      ...inactiveTrackPages().map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      })),
      // Private AI Kid Coding Studio & published student project links: never index.
      {
        source: "/kid-studio",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/kid-studio/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      // Blog Studio images are committed to public/images/blog/ via the GitHub API.
      // Until the next deploy includes a new file, serve it from the repo (public).
      fallback: [
        {
          source: "/images/blog/:path*",
          destination:
            "https://raw.githubusercontent.com/amanmunjaljaipur/VeloraLabs/main/public/images/blog/:path*",
        },
      ],
    };
  },
  async redirects() {
    return [
      // Old off-audience images replaced by school-student illustrations (Dec 2026).
      // /images/* is cached immutable for a year, so the new art uses new filenames;
      // these keep old URLs (cached pages, saved CMS blocks) working.
      { source: "/images/audience-students-premium.jpg", destination: "/images/audience-students-hero-v3.jpg", permanent: true },
      { source: "/images/collaboration.jpg", destination: "/images/online-class-welcome.jpg", permanent: true },
      { source: "/images/presentation.jpg", destination: "/images/student-question-online-class.jpg", permanent: true },
      { source: "/images/ai-learning.jpg", destination: "/images/student-ai-ideas.jpg", permanent: true },
      { source: "/images/mental-models.jpg", destination: "/images/student-mind-map.jpg", permanent: true },
      { source: "/images/workshop.jpg", destination: "/images/students-image-sorter.jpg", permanent: true },
      // Blog images that used to be served from Vercel Blob (store suspended Dec 2026)
      // now live in the repo.
      {
        source: "/api/media/blog-images/manual/checkaianswers-1796787982968-1ea5058b.webp",
        destination: "/images/blog/manual/checkaianswers-cover.webp",
        permanent: true,
      },
      {
        source: "/api/media/blog-images/manual/checkaianswers-1796788012363-24312f1f.webp",
        destination: "/images/blog/manual/checkaianswers-3s-check.webp",
        permanent: true,
      },
      // Temporary (307) redirects for tracks that are switched off. Must stay first so they
      // win over the permanent rules below. Driven by ACTIVE_TRACKS in src/lib/tracks.ts.
      ...inactiveTrackRedirects(),
      {
        source: "/for/:slug",
        destination: "/courses/:slug",
        permanent: true,
      },
      {
        source: "/terms-of-service",
        destination: "/terms",
        permanent: true,
      },
      {
        source: "/privacy-policy",
        destination: "/privacy",
        permanent: true,
      },
      {
        source: "/refund",
        destination: "/refund-policy",
        permanent: true,
      },
      {
        source: "/workshops",
        destination: "/corporate",
        permanent: true,
      },
      // Developer/enterprise docs are leftover from the earlier multi-track site; not part of the
      // school-facing site. Temporary redirect so the page can come back if ever needed.
      {
        source: "/docs",
        destination: "/resources",
        permanent: false,
      },
      {
        source: "/docs/:path*",
        destination: "/resources",
        permanent: false,
      },
      // Testimonials are not real yet (Aman, 8 Dec 2026): the testimonial pages redirect temporarily to home.
      ...(TESTIMONIALS_ENABLED
        ? []
        : TESTIMONIAL_PAGES.map((source) => ({ source, destination: "/", permanent: false as const }))),
    ];
  },
};

export default nextConfig;
