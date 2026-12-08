import type { LucideIcon } from "lucide-react";
import {
  CalendarDays,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Receipt,
  Shield,
} from "lucide-react";

import {
  getNavConfigForRole,
  type NavItemConfig,
} from "@/features/dashboard/lib/nav-config";
import type { UserRole } from "@/types";

const navIcons: Record<string, LucideIcon> = {
  "/dashboard": LayoutDashboard,
  "/dashboard/whatsapp": MessageSquare,
  "/dashboard/appointments": CalendarDays,
  "/dashboard/quotes": FileText,
  "/dashboard/billing": Receipt,
  "/dashboard/admin": Shield,
};

export type NavItem = NavItemConfig & {
  icon: LucideIcon;
};

export function getNavItemsForRole(role: UserRole | null | undefined): NavItem[] {
  return getNavConfigForRole(role).map((item) => ({
    ...item,
    icon: navIcons[item.href] ?? LayoutDashboard,
  }));
}
