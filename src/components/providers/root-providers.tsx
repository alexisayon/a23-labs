"use client";

import { usePathname } from "next/navigation";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";

export function RootProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const toaster = <Toaster richColors closeButton />;

  if (pathname === "/") {
    return (
      <>
        {children}
        {toaster}
      </>
    );
  }

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
      {toaster}
    </ThemeProvider>
  );
}
