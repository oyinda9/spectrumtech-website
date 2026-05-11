import Link from "next/link";
import { Logo } from "./logo";

const links = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)]/60 bg-[#07070b]/70 backdrop-blur supports-[backdrop-filter]:bg-[#07070b]/50">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Logo />
        <nav className="hidden items-center gap-1 text-sm text-[var(--muted)] md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 transition-colors hover:bg-white/5 hover:text-[var(--foreground)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/services"
            className="hidden rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--muted)] transition-colors hover:border-[var(--accent)]/60 hover:text-[var(--foreground)] sm:inline-flex"
          >
            Our Services
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-black transition-shadow hover:shadow-[0_0_32px_-8px_rgba(0,255,209,0.85)]"
          >
            Get Started
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
