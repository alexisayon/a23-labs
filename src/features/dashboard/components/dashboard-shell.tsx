"use client";

import { AppSidebar } from "@/features/dashboard/components/app-sidebar";
import { DashboardNavbar } from "@/features/dashboard/components/dashboard-navbar";
import { SidebarProvider } from "@/features/dashboard/components/sidebar-provider";
import type { NavItem } from "@/features/dashboard/lib/nav";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { Profile } from "@/types";

export function DashboardShell({
  profile,
  navItems,
  children,
}: Readonly<{
  profile: Profile | null;
  navItems: NavItem[];
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <TooltipProvider delayDuration={0}>
        <div className="flex min-h-svh w-full bg-background">
          <AppSidebar items={navItems} />
          <div className="flex min-w-0 flex-1 flex-col">
            <DashboardNavbar profile={profile} />
            <main className="flex-1 p-4 sm:p-6">{children}</main>
          </div>
        </div>
      </TooltipProvider>
    </SidebarProvider>
  );
}
