import Image from "next/image";
import Link from "next/link";

export default function AppLogo({ withText = true }: { withText?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2 shrink-0">
      <Image src="/assets/images/app_logo.png" alt="Veritas" width={32} height={32} />
      {withText && (
        <span className="font-display text-lg font-bold tracking-tight text-ink-900">
          Veritas
        </span>
      )}
    </Link>
  );
}
