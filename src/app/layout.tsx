import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { RootProviders } from "@/components/providers/root-providers";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "A23 Labs — Ideas into systems.",
    template: "%s · A23 Labs",
  },
  description:
    "Estudio independiente en México: productos digitales, apps web, automatización, rescate de sistemas sin soporte y rediseño.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <RootProviders>{children}</RootProviders>
      </body>
    </html>
  );
}
