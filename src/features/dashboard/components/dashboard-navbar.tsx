"use client";

import Link from "next/link";
import { LogOut, UserRound } from "lucide-react";

import { logoutAction } from "@/features/auth/actions/auth";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSidebar } from "@/features/dashboard/components/sidebar-provider";
import type { Profile } from "@/types";
import { Menu } from "lucide-react";

function getInitials(profile: Profile | null) {
  const source = profile?.full_name?.trim() || profile?.email || "U";
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0]![0]!}${parts[1]![0]!}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

function roleLabel(role: Profile["role"] | undefined) {
  switch (role) {
    case "admin":
      return "Admin";
    case "client":
      return "Cliente";
    case "user":
      return "Usuario";
    default:
      return "Sin rol";
  }
}

export function UserNav({ profile }: { profile: Profile | null }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          className="relative h-9 gap-2 rounded-lg px-2"
        >
          <Avatar size="sm">
            {profile?.avatar_url ? (
              <AvatarImage src={profile.avatar_url} alt={profile.full_name ?? ""} />
            ) : null}
            <AvatarFallback>{getInitials(profile)}</AvatarFallback>
          </Avatar>
          <span className="hidden max-w-[10rem] truncate text-left text-sm md:inline">
            {profile?.full_name ?? profile?.email ?? "Cuenta"}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="space-y-1 font-normal">
          <p className="truncate text-sm font-medium">
            {profile?.full_name ?? "Usuario"}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {profile?.email}
          </p>
          <p className="text-xs text-muted-foreground">
            {roleLabel(profile?.role)}
          </p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/dashboard">
            <UserRound />
            Mi panel
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <form action={logoutAction}>
          <DropdownMenuItem asChild>
            <button type="submit" className="w-full cursor-default">
              <LogOut />
              Cerrar sesión
            </button>
          </DropdownMenuItem>
        </form>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function DashboardNavbar({ profile }: { profile: Profile | null }) {
  const { toggleMobileOpen } = useSidebar();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur supports-backdrop-filter:bg-background/80 sm:px-6">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={toggleMobileOpen}
        aria-label="Abrir menú"
      >
        <Menu />
      </Button>

      <div className="flex min-w-0 flex-1 flex-col">
        <p className="truncate text-sm font-medium md:hidden">A23 Labs</p>
        <p className="hidden text-sm text-muted-foreground md:block">
          Soluciones digitales
        </p>
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle />
        <UserNav profile={profile} />
      </div>
    </header>
  );
}
