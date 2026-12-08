import { auth } from "@/auth";
import { isHardcodedSuperAdmin } from "@/lib/roles";
import { isAdminRole, isSuperAdminAnyRole, isSuperAdminRole } from "@/lib/session-access";

/** Site CMS and CRM - admin and super_admin. */
export async function requireCmsEditor() {
  const session = await auth();
  if (!session?.user) return null;
  if (isHardcodedSuperAdmin(session.user.email)) return session;
  if (!isAdminRole(session.user.role)) return null;
  return session;
}

/**
 * Super Admin only - used by the Blog Studio "Write post manually" form,
 * its image upload and manual-post body edits. Reuses the same session and
 * hardcoded-owner checks as requireCmsEditor().
 */
export async function requireSuperAdmin() {
  const session = await auth();
  if (!session?.user) return null;
  if (isHardcodedSuperAdmin(session.user.email)) return session;
  if (isSuperAdminRole(session.user.role)) return session;
  if (isSuperAdminAnyRole(session.user.roles)) return session;
  return null;
}
