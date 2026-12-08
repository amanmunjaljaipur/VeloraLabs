import { BlogStudio } from "@/components/admin/BlogStudio";
import { requireSuperAdmin } from "@/lib/cms/admin-auth";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Blog Studio",
  description: "Schedule and generate Verlin Labs blog posts with Gen AI.",
  path: "/admin/blog",
});

export default async function AdminBlogPage() {
  const isSuperAdmin = Boolean(await requireSuperAdmin());
  return <BlogStudio isSuperAdmin={isSuperAdmin} />;
}
