"use client";

import Link from "next/link";
import { useState } from "react";
import AppLogo from "./ui/AppLogo";
import AppIcon from "./ui/AppIcon";
import Toggle from "./ui/Toggle";
import { useI18n } from "@/lib/i18n";

export default function Topbar({ onMenuClick }: { onMenuClick?: () => void }) {
  const { lang, setLang, t } = useI18n();

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur border-b border-ink-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 text-ink-700"
          aria-label="Open menu"
        >
          <AppIcon name="menu" className="w-5 h-5" />
        </button>

        <AppLogo />

        <nav className="hidden md:flex items-center gap-5 ml-4 text-sm font-medium text-ink-700">
          <Link href="/" className="hover:text-ink-900">
            {t("feed")}
          </Link>
          <Link href="/settings" className="hover:text-ink-900">
            {t("settings")}
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <Toggle
            checked={lang === "te"}
            onChange={(checked) => setLang(checked ? "te" : "en")}
            onLabel="తె"
            offLabel="EN"
          />
          <Link
            href="/sign-up-login"
            className="text-sm font-semibold text-white bg-ink-900 rounded-lg px-3.5 py-1.5 hover:bg-ink-700"
          >
            {t("signIn")}
          </Link>
        </div>
      </div>
    </header>
  );
}
