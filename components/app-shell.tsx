"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Receipt,
  Stethoscope,
  FolderOpen,
  Sparkles,
  Settings,
  Menu,
  X,
  Plus,
  Search,
  Bell,
} from "lucide-react";

import { useClinicConfig } from "@/lib/clinic-config";
import { useLanguage } from "@/lib/i18n";
import { TODAY } from "@/lib/data";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", key: "dashboard", icon: LayoutDashboard },
  { href: "/patients", key: "patients", icon: Users },
  { href: "/appointments", key: "appointments", icon: CalendarDays },
  { href: "/billing", key: "billing", icon: Receipt },
  { href: "/staff", key: "staff", icon: Stethoscope },
  { href: "/records", key: "records", icon: FolderOpen },
  { href: "/assistant", key: "assistant", icon: Sparkles },
  { href: "/settings", key: "settings", icon: Settings },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const config = useClinicConfig();
  const { t, loc, lang, setLang } = useLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const SidebarContent = (
    <div className="flex h-full flex-col bg-[#0A1628] text-white">
      <div className="flex h-16 items-center gap-3 px-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0D9488] text-sm font-bold">
          CH
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{config.clinicName}</p>
          <p className="text-[11px] text-white/45">{t("nav", "practiceCRM")}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
        {NAV.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-white/[0.07] font-medium text-white"
                  : "text-white/55 hover:bg-white/[0.04] hover:text-white/90"
              )}
            >
              {active && (
                <span className="absolute inset-y-1.5 start-0 w-0.5 rounded-full bg-[#0D9488]" />
              )}
              <item.icon
                className={cn(
                  "h-[18px] w-[18px] shrink-0",
                  active ? "text-[#2DD4BF]" : "text-white/45"
                )}
                strokeWidth={1.75}
              />
              <span>{t("nav", item.key)}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold">
            NE
          </span>
          <div className="min-w-0 text-sm">
            <p className="truncate font-medium">
              {lang === "ar" ? "نورة العنزي" : "Noura Al-Enezi"}
            </p>
            <p className="truncate text-[11px] text-white/45">
              {t("nav", "practiceManager")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 start-0 z-40 hidden w-64 lg:block">
        {SidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 start-0 w-64 shadow-xl">
            <button
              className="absolute end-3 top-4 z-10 rounded-md p-1.5 text-white/70 hover:bg-white/10"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main column */}
      <div className="lg:ps-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-white/90 px-4 backdrop-blur sm:px-6">
          <button
            className="rounded-md p-2 text-foreground hover:bg-secondary lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="relative hidden flex-1 max-w-md sm:block">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder={t("common", "search")}
              className="h-9 w-full rounded-lg border border-input bg-secondary/60 px-3 ps-9 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <div className="ms-auto flex items-center gap-3">
            {/* Language toggle */}
            <div className="flex items-center overflow-hidden rounded-lg border border-border text-sm font-medium">
              <button
                onClick={() => setLang("en")}
                className={cn(
                  "px-3 py-1.5 transition-colors",
                  lang === "en"
                    ? "bg-[#0A1628] text-white"
                    : "text-muted-foreground hover:bg-secondary"
                )}
              >
                EN
              </button>
              <button
                onClick={() => setLang("ar")}
                className={cn(
                  "px-3 py-1.5 font-cairo transition-colors",
                  lang === "ar"
                    ? "bg-[#0A1628] text-white"
                    : "text-muted-foreground hover:bg-secondary"
                )}
              >
                عربي
              </button>
            </div>

            <span className="hidden text-sm text-muted-foreground md:inline">
              {loc(TODAY)}
            </span>
            <button
              className="relative rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" strokeWidth={1.75} />
              <span className="absolute end-1.5 top-1.5 h-2 w-2 rounded-full bg-[#0D9488]" />
            </button>
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
