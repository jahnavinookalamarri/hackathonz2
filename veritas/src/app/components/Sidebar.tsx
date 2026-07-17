"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import Modal from "./ui/Modal";
import AppLogo from "./ui/AppLogo";

export default function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n();

  return (
    <Modal open={open} onClose={onClose}>
      <div className="flex flex-col gap-4">
        <AppLogo />
        <nav className="flex flex-col gap-1 text-sm font-medium text-ink-700">
          <Link href="/" onClick={onClose} className="py-2 hover:text-ink-900">
            {t("feed")}
          </Link>
          <Link href="/settings" onClick={onClose} className="py-2 hover:text-ink-900">
            {t("settings")}
          </Link>
          <Link href="/settings#feedback" onClick={onClose} className="py-2 hover:text-ink-900">
            {t("feedback")}
          </Link>
          <Link href="/sign-up-login" onClick={onClose} className="py-2 hover:text-ink-900">
            {t("signIn")}
          </Link>
        </nav>
      </div>
    </Modal>
  );
}
