import Link from "next/link";
import { Logo } from "./logo";

const sections = [
  {
    heading: "Services",
    links: [
      { href: "/services#social", label: "Social applications" },
      { href: "/services#web", label: "Web development" },
      { href: "/services#edtech", label: "Educational technology" },
      { href: "/services#healthtech", label: "Healthcare technology" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/about#mission", label: "Mission & vision" },
      { href: "/about#founder", label: "Meet the founder" },
    ],
  },
  {
    heading: "Get in touch",
    links: [
      { href: "/contact", label: "Contact us" },
      { href: "mailto:info@spectrumtech.com", label: "info@spectrumtech.com" },
      { href: "/contact", label: "Start a project" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)]/60 bg-[#07070b]">
      <div className="mx-auto w-full max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-[var(--muted)]">
              A Nigerian technology startup based in Abuja. We build innovative
              digital solutions that empower people and communities.
            </p>
          </div>
          {sections.map((section) => (
            <div key={section.heading}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                {section.heading}
              </h4>
              <ul className="mt-4 space-y-2 text-sm">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[var(--foreground)]/80 transition-colors hover:text-[var(--accent)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border)]/60 pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} SpectrumTech. All rights reserved.</p>
          <p>
            Building innovative digital solutions that{" "}
            <span className="text-gradient font-medium">
              empower people and communities.
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
