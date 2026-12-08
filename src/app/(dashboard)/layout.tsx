import { getCurrentProfile } from "@/features/auth/actions/auth";
import { DashboardShell } from "@/features/dashboard/components/dashboard-shell";
import { getNavItemsForRole } from "@/features/dashboard/lib/nav";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = await getCurrentProfile();
  const navItems = getNavItemsForRole(profile?.role);

  return (
    <DashboardShell profile={profile} navItems={navItems}>
      {children}
    </DashboardShell>
  );
}
