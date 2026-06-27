import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

import { ThemeApplier } from "@/components/theme-applier";
import { AppShell } from "@/components/app-shell";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "ClearHealth Clinic — Practice CRM",
  description:
    "ClearHealth Clinic practice-management CRM: patients, appointments, billing, staff, records, and an AI assistant — a demo template for medical practices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeApplier />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
