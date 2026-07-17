import type { Metadata } from "next";
import { I18nProvider } from "@/lib/i18n";
import "../styles/index.css";

export const metadata: Metadata = {
  title: "Veritas — AI & ML-Powered News Bias & Transparency Platform",
  description:
    "AI-summarized, veracity-scored, bias-scored news from multiple publishers — available in English and Telugu.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-paper text-ink-900 font-body">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
