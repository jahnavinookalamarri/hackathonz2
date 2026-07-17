"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppLogo from "../components/ui/AppLogo";
import { useI18n } from "@/lib/i18n";

export default function SignUpLoginPage() {
  const { t } = useI18n();
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, email, password }),
      });
      if (res.ok) router.push("/settings");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-paper">
      <div className="w-full max-w-sm rounded-xl border border-ink-100 bg-white p-6 shadow-card">
        <div className="flex flex-col items-center gap-3 mb-6">
          <AppLogo />
          <p className="text-sm text-slate text-center">{t("loginPrompt")}</p>
        </div>

        <div className="flex rounded-lg bg-paper p-1 mb-5 text-sm font-medium">
          <button
            onClick={() => setMode("signin")}
            className={`flex-1 rounded-md py-1.5 ${mode === "signin" ? "bg-white shadow-card text-ink-900" : "text-slate"}`}
          >
            {t("signIn")}
          </button>
          <button
            onClick={() => setMode("signup")}
            className={`flex-1 rounded-md py-1.5 ${mode === "signup" ? "bg-white shadow-card text-ink-900" : "text-slate"}`}
          >
            {t("signUp")}
          </button>
        </div>

        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-ink-700">{t("email")}</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-lg border border-ink-100 px-3 py-2 text-sm"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-ink-700">{t("password")}</span>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-lg border border-ink-100 px-3 py-2 text-sm"
            />
          </label>

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-2 text-sm font-semibold text-white bg-ink-900 rounded-lg px-4 py-2 hover:bg-ink-700 disabled:opacity-60"
          >
            {mode === "signin" ? t("signIn") : t("signUp")}
          </button>
          {status === "error" && (
            <p className="text-xs text-alert">Couldn't complete that — check your details and try again.</p>
          )}
        </form>

        <Link
          href="/"
          className="block text-center text-xs text-slate hover:text-ink-900 mt-4 hover:underline"
        >
          {t("continueGuest")}
        </Link>
      </div>
    </div>
  );
}
