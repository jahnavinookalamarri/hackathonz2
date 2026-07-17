import Link from "next/link";
import AppLogo from "./components/ui/AppLogo";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4 text-center">
      <AppLogo />
      <h1 className="font-display text-3xl font-bold text-ink-900">Page not found</h1>
      <p className="text-sm text-slate max-w-sm">
        The page you're looking for doesn't exist, or the story has moved.
      </p>
      <Link
        href="/"
        className="text-sm font-semibold text-white bg-ink-900 rounded-lg px-4 py-2 hover:bg-ink-700"
      >
        Back to the feed
      </Link>
    </div>
  );
}
