import type { UserRole } from "@/types";

export type NavItemConfig = {
  title: string;
  href: string;
  roles: UserRole[];
};

export const dashboardNavConfig: NavItemConfig[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    roles: ["admin", "client", "user"],
  },
  {
    title: "WhatsApp",
    href: "/dashboard/whatsapp",
    roles: ["admin", "client"],
  },
  {
    title: "Citas",
    href: "/dashboard/appointments",
    roles: ["admin", "client", "user"],
  },
  {
    title: "Cotizadores",
    href: "/dashboard/quotes",
    roles: ["admin", "client", "user"],
  },
  {
    title: "Billing",
    href: "/dashboard/billing",
    roles: ["admin", "client"],
  },
  {
    title: "Admin",
    href: "/dashboard/admin",
    roles: ["admin"],
  },
];

export function getNavConfigForRole(
  role: UserRole | null | undefined,
): NavItemConfig[] {
  if (!role) {
    return dashboardNavConfig.filter((item) => item.href === "/dashboard");
  }

  return dashboardNavConfig.filter((item) => item.roles.includes(role));
}

export function getRequiredRolesForPath(pathname: string): UserRole[] | null {
  const match = dashboardNavConfig
    .filter((item) => item.href !== "/dashboard")
    .sort((a, b) => b.href.length - a.href.length)
    .find(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
    );

  return match?.roles ?? null;
}
