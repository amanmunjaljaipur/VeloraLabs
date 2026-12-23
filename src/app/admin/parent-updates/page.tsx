import { auth } from "@/auth";
import { ParentUpdatesPanel } from "@/components/admin/ParentUpdatesPanel";
import { PageHeader } from "@/components/layout/PageHeader";
import { isAdminRole } from "@/lib/session-access";
import { isHardcodedSuperAdmin } from "@/lib/roles";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Parent Updates",
  description: "Parent emails, weekly update previews and send log.",
  robots: { index: false, follow: false },
};

export default async function ParentUpdatesAdminPage() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/admin/parent-updates");
  const role = session.user.role;
  if (!isHardcodedSuperAdmin(session.user.email) && (!role || !isAdminRole(role))) redirect("/");

  return (
    <>
      <PageHeader
        title="Parent Updates"
        subtitle="Weekly progress update emails for parents of enrolled students: parent emails, previews, test send and log."
      />
      <ParentUpdatesPanel />
    </>
  );
}
