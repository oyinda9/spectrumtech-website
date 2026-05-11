import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "SpectrumTech builds social applications, web platforms, and digital tools across education, healthcare, politics, business, and community development.",
};

const services = [
  {
    id: "social",
    eyebrow: "01",
    title: "Social application development",
    pitch:
      "Scalable, user-friendly social platforms that connect people, communities, and organizations.",
    bullets: [
      "Member profiles, feeds, messaging, and groups",
      "Web and mobile, designed to work together",
      "Built to scale from your first 100 users to your first 100,000",
    ],
  },
  {
    id: "web",
    eyebrow: "02",
    title: "Web development",
    pitch:
      "Modern, responsive, high-performing websites tailored to your brand and business goals.",
    bullets: [
      "Marketing sites, dashboards, and web applications",
      "Accessibility and performance as defaults, not afterthoughts",
      "CMS integration so your team can keep shipping content",
    ],
  },
  {
    id: "edtech",
    eyebrow: "03",
    title: "Educational technology",
    pitch:
      "Platforms that improve learning experiences for schools, students, and educational organizations.",
    bullets: [
      "Learning management systems and student portals",
      "Assessment tools, content delivery, and progress tracking",
      "Built for low-bandwidth realities of African classrooms",
    ],
  },
  {
    id: "healthtech",
    eyebrow: "04",
    title: "Healthcare technology",
    pitch:
      "Digital tools and applications that enhance healthcare accessibility, communication, and management.",
    bullets: [
      "Patient portals and appointment scheduling",
      "Clinic and pharmacy management tools",
      "Secure messaging between providers and patients",
    ],
  },
  {
    id: "civic",
    eyebrow: "05",
    title: "Political & community platforms",
    pitch:
      "Digital platforms that encourage engagement, communication, and transparency for organizations and leaders.",
    bullets: [
      "Constituent engagement and feedback channels",
      "Community organizing and event coordination",
      "Transparent reporting and public dashboards",
    ],
  },
  {
    id: "custom",
    eyebrow: "06",
    title: "Custom software solutions",
    pitch:
      "Unique ideas turned into fully functional digital products, built specifically for your needs.",
    bullets: [
      "Internal tools, automations, and back-office software",
      "API integrations with the systems you already use",
      "Built to your spec — we follow your stack, not ours",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden border-b border-[var(--border)]/60">
        <div className="spectrum-grid absolute inset-0" aria-hidden />
        <div className="relative mx-auto w-full max-w-6xl px-6 py-24">
          <span className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            Our Services
          </span>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
            Six ways we turn your idea <br />
            <span className="text-gradient">into shipped software.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[var(--muted)]">
            SpectrumTech builds across the sectors that shape everyday life —
            education, healthcare, politics, business, and community
            development. Pick the lane that fits your idea, or talk to us about
            something custom.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-24">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)]/60 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="relative bg-[#07070b] p-8"
            >
              <div className="text-xs font-mono text-[var(--accent)]">
                {service.eyebrow}
              </div>
              <h2 className="mt-3 text-xl font-semibold tracking-tight">
                {service.title}
              </h2>
              <p className="mt-3 text-sm text-[var(--muted)]">
                {service.pitch}
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                {service.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--accent)] shadow-[0_0_8px_rgba(0,255,209,0.8)]"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--border)]/60 bg-[var(--surface)]/30">
        <div className="mx-auto w-full max-w-6xl px-6 py-24">
          <div className="rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[#0e0e16] via-[#0a0a14] to-[#0e0e16] p-10 md:p-14">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Let&apos;s build something amazing{" "}
                <span className="text-gradient">together.</span>
              </h2>
              <p className="mt-4 text-[var(--muted)]">
                Have an idea, project, or vision you want to bring to life?
                Send us a paragraph — what you&apos;re trying to build, who
                it&apos;s for, and when you want it in the world.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-medium text-black transition-shadow hover:shadow-[0_0_40px_-8px_rgba(0,255,209,0.85)]"
                >
                  Get Started
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[var(--border)] px-6 text-sm transition-colors hover:border-[var(--accent)]/60"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
