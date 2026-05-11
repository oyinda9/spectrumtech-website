import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2 font-semibold tracking-tight ${className}`}
    >
      <span
        aria-hidden
        className="relative inline-flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-[#00ffd1] via-[#7ab8ff] to-[#ff2dd1] shadow-[0_0_24px_-4px_rgba(0,255,209,0.6)]"
      >
        <span className="absolute inset-[2px] rounded-[4px] bg-[#07070b]" />
        <span className="relative h-2 w-2 rounded-full bg-gradient-to-br from-[#00ffd1] to-[#ff2dd1]" />
      </span>
      <span className="text-base">
        Spectrum<span className="text-[var(--accent)]">Tech</span>
      </span>
    </Link>
  );
}
