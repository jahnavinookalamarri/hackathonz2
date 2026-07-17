"use client";

import { ReactNode, useState } from "react";
import Topbar from "./Topbar";
import Sidebar from "./Sidebar";
import PublisherSidebar from "./PublisherSidebar";

export default function AppLayout({
  children,
  showPublisherSidebar = true,
}: {
  children: ReactNode;
  showPublisherSidebar?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Topbar onMenuClick={() => setMenuOpen(true)} />
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="max-w-7xl w-full mx-auto px-4 py-6 flex gap-6 flex-1">
        <div className="flex-1 min-w-0">{children}</div>
        {showPublisherSidebar && <PublisherSidebar />}
      </main>
      <footer className="border-t border-ink-100 py-6 text-center text-xs text-slate">
        Veritas — AI-summarized news, verified for accuracy and framing.
      </footer>
    </div>
  );
}
