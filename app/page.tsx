import Link from "next/link";

const services = [
  {
    title: "Social application development",
    description:
      "We build scalable, user-friendly social platforms that connect people, communities, and organizations.",
  },
  {
    title: "Web development",
    description:
      "Modern, responsive, high-performing websites tailored to your brand and business goals.",
  },
  {
    title: "Educational technology",
    description:
      "Platforms that improve learning experiences for schools, students, and educational organizations.",
  },
  {
    title: "Healthcare technology",
    description:
      "Digital tools and applications that enhance healthcare accessibility, communication, and management.",
  },
];

const whyUs = [
  {
    title: "Innovation-driven",
    body: "We combine creativity and technology to build modern digital experiences.",
  },
  {
    title: "User-focused solutions",
    body: "Every product we create is designed with users in mind to ensure simplicity and functionality.",
  },
  {
    title: "Passion for impact",
    body: "We are passionate about creating solutions that positively affect lives and communities.",
  },
  {
    title: "Reliable partnership",
    body: "We work closely with our clients from idea to launch, ensuring quality and satisfaction at every stage.",
  },
];

export default function Home() {
  return (
    <div className="relative flex flex-col">
      <section className="relative overflow-hidden">
        <div className="spectrum-grid absolute inset-0" aria-hidden />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-24 md:pt-32">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/60 px-3 py-1 text-xs text-[var(--muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_12px_rgba(0,255,209,0.9)]" />
              A young technology startup based in Abuja, Nigeria
            </span>
            <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
              Building digital solutions that{" "}
              <span className="text-gradient">bring dreams to life.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-[var(--muted)]">
              At SpectrumTech, we create innovative social applications that
              empower individuals, organizations, and communities to achieve
              meaningful impact across education, healthcare, politics,
              business, and beyond.
            </p>
            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-medium text-black transition-shadow hover:shadow-[0_0_40px_-8px_rgba(0,255,209,0.85)]"
              >
                Get Started
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/services"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[var(--border)] px-6 text-sm text-[var(--foreground)] transition-colors hover:border-[var(--accent)]/60"
              >
                Explore Our Services
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-full px-6 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="relative mx-auto mt-20 max-w-5xl">
            <div
              className="absolute -inset-x-8 -inset-y-4 -z-10 rounded-[28px] bg-gradient-to-r from-[#00ffd1]/20 via-transparent to-[#ff2dd1]/20 blur-2xl"
              aria-hidden
            />
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 shadow-2xl backdrop-blur">
              <div className="flex items-center gap-2 border-b border-[var(--border)]/60 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-xs text-[var(--muted)]">
                  spectrumtech › studio › active-projects
                </span>
              </div>
              <div className="grid gap-6 p-6 md:grid-cols-[1.2fr_1fr]">
                <div className="space-y-3">
                  {[
                    { name: "education · learning platform", state: "shipping" },
                    { name: "healthcare · patient portal", state: "in-design" },
                    { name: "politics · community engagement app", state: "in-build" },
                    { name: "business · operations tool", state: "shipping" },
                    { name: "community · connect platform", state: "discovery" },
                  ].map((row, i) => (
                    <div
                      key={row.name}
                      className="flex items-center gap-3 text-sm"
                    >
                      <span className="w-64 truncate font-mono text-xs text-[var(--muted)]">
                        {row.name}
                      </span>
                      <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/5">
                        <div
                          className={`absolute inset-y-0 left-0 rounded-full ${
                            row.state === "discovery"
                              ? "bg-[var(--accent-2)]"
                              : "bg-[var(--accent)]"
                          }`}
                          style={{ width: `${[78, 42, 56, 88, 18][i]}%` }}
                        />
                      </div>
                      <span className="w-20 text-right font-mono text-xs text-[var(--muted)]">
                        {row.state}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-[var(--border)]/60 bg-[#0a0a14] p-4 font-mono text-xs leading-relaxed text-[var(--muted)]">
                  <div className="text-[var(--accent)]">▌ what we build</div>
                  <div className="mt-2">
                    <span className="text-white">/</span> education platforms
                  </div>
                  <div>
                    <span className="text-white">/</span> healthcare tools
                  </div>
                  <div>
                    <span className="text-white">/</span> political &amp; community apps
                  </div>
                  <div>
                    <span className="text-white">/</span> business software
                  </div>
                  <div className="mt-3 text-white">
                    based in{" "}
                    <span className="text-[var(--accent)]">Abuja, Nigeria</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            What we do
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            Software for the sectors that{" "}
            <span className="text-gradient">shape lives.</span>
          </h2>
          <p className="mt-4 text-[var(--muted)]">
            From education and healthcare to politics and community
            development, our solutions are designed to empower users, simplify
            processes, and inspire progress.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/60 p-8 transition-colors hover:border-[var(--accent)]/50"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[var(--accent)]/0 blur-3xl transition-colors group-hover:bg-[var(--accent)]/10"
              />
              <h3 className="text-lg font-semibold tracking-tight">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Link
            href="/services"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border)] px-5 text-sm transition-colors hover:border-[var(--accent)]/60"
          >
            See all services
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      <section className="border-t border-[var(--border)]/60 bg-[var(--surface)]/30">
        <div className="mx-auto w-full max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              Why SpectrumTech
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Every great idea deserves the right{" "}
              <span className="text-gradient">platform to thrive.</span>
            </h2>
            <p className="mt-4 text-[var(--muted)]">
              We&apos;re a young team, but we take every project as if our
              reputation depends on it — because it does.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[var(--border)] bg-[#07070b] p-6"
              >
                <h3 className="text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border)]/60">
        <div className="mx-auto w-full max-w-6xl px-6 py-24">
          <div className="rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[#0e0e16] via-[#0a0a14] to-[#0e0e16] p-10 md:p-14">
            <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                  Let&apos;s build something amazing{" "}
                  <span className="text-gradient">together.</span>
                </h2>
                <p className="mt-4 max-w-xl text-[var(--muted)]">
                  Have an idea, project, or vision you want to bring to life?
                  SpectrumTech is ready to help you create innovative digital
                  solutions that make an impact.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/contact"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-medium text-black transition-shadow hover:shadow-[0_0_40px_-8px_rgba(0,255,209,0.85)]"
                  >
                    Contact Us
                    <span aria-hidden>→</span>
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-[var(--border)] px-6 text-sm transition-colors hover:border-[var(--accent)]/60"
                  >
                    Meet the founder
                  </Link>
                </div>
              </div>
              <div className="rounded-2xl border border-[var(--border)]/60 bg-[#07070b] p-6 font-mono text-xs leading-relaxed text-[var(--muted)]">
                <div className="text-[var(--accent)]">▌ get in touch</div>
                <div className="mt-2">
                  <span className="text-white">location</span> Abuja, Nigeria
                </div>
                <div>
                  <span className="text-white">email</span>{" "}
                  info@spectrumtech.com
                </div>
                <div>
                  <span className="text-white">phone</span> 0813 282 8531
                </div>
                <div className="mt-3 text-white">
                  reply by{" "}
                  <span className="text-[var(--accent)]">
                    next business day
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
