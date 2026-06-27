"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";

import { useLanguage } from "@/lib/i18n";

export function AskAiButton() {
  const { t } = useLanguage();
  return (
    <Link
      href="/assistant"
      className="group fixed bottom-6 end-6 z-40 flex items-center gap-2 rounded-full bg-[#0A1628] py-3 pe-5 ps-4 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-all hover:scale-105 active:scale-95"
    >
      <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#0D9488]/20">
        <Sparkles className="h-4 w-4 text-[#2DD4BF]" />
        <span className="absolute -end-0.5 -top-0.5 flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0D9488] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#0D9488]" />
        </span>
      </span>
      {t("assistant", "askAi")}
    </Link>
  );
}
