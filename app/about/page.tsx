import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "SpectrumTech is a Nigerian technology startup founded in Abuja by Sholanke Precious Oyindamola. We build innovative digital solutions that bring dreams to life.",
};

export default function AboutPage() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden border-b border-[var(--border)]/60">
        <div className="spectrum-grid absolute inset-0" aria-hidden />
        <div className="relative mx-auto w-full max-w-6xl px-6 py-24">
          <span className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            About SpectrumTech
          </span>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
            Every great idea deserves <br />
            <span className="text-gradient">
              the right platform to thrive.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[var(--muted)]">
            Founded in Abuja, Nigeria, by Sholanke Precious Oyindamola,
            SpectrumTech is a forward-thinking technology startup dedicated to
            transforming ideas into impactful digital solutions.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
          <h2 className="text-3xl font-semibold tracking-tight">
            About <span className="text-gradient">SpectrumTech.</span>
          </h2>
          <div className="space-y-5 text-[var(--foreground)]/90">
            <p>
              Established towards the end of 2025, SpectrumTech was created
              with a vision to help people and organizations bring their dreams
              to life through technology. We specialize in building modern
              social applications that solve real-world problems and create
              opportunities for growth, connection, and innovation.
            </p>
            <p>
              From education and healthcare to politics and community
              development, our solutions are designed to empower users,
              simplify processes, and inspire progress.
            </p>
            <p className="text-[var(--foreground)]">
              At SpectrumTech, we believe that every great idea deserves the
              right platform to thrive.
            </p>
          </div>
        </div>
      </section>

      <section
        id="mission"
        className="border-t border-[var(--border)]/60 bg-[var(--surface)]/30"
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-24">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-[#07070b] p-10">
              <span className="text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                Our mission
              </span>
              <p className="mt-4 text-xl leading-relaxed">
                To empower individuals, businesses, and communities by building
                innovative digital solutions that transform ideas into
                real-world impact.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[#07070b] p-10">
              <span className="text-xs uppercase tracking-[0.18em] text-[var(--accent-2)]">
                Our vision
              </span>
              <p className="mt-4 text-xl leading-relaxed">
                To become a leading technology company in Africa and beyond,
                recognized for creating powerful social applications that
                inspire change, innovation, and opportunity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border)]/60">
        <div className="mx-auto w-full max-w-6xl px-6 py-24">
          <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
            <h2 className="text-3xl font-semibold tracking-tight">
              Our <span className="text-gradient">story.</span>
            </h2>
            <div className="space-y-5 text-[var(--foreground)]/90">
              <p>
                SpectrumTech began with a simple but powerful vision — using
                technology to help people achieve their dreams and create
                meaningful impact.
              </p>
              <p>
                Founded in Abuja, Nigeria, by Sholanke Precious Oyindamola, the
                company was established to develop innovative social
                applications and digital platforms that solve real-world
                challenges across education, healthcare, politics, business,
                and community development.
              </p>
              <p>
                What started as a bold idea towards the end of 2025 is growing
                into a mission-driven technology company focused on innovation,
                empowerment, and transformation.
              </p>
              <p className="text-[var(--foreground)]">
                Today, SpectrumTech continues to bridge ideas with opportunity,
                helping clients turn their visions into reality through modern
                technology solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="founder"
        className="border-t border-[var(--border)]/60 bg-[var(--surface)]/30"
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-24">
          <span className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            Meet the founder
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            The vision behind{" "}
            <span className="text-gradient">SpectrumTech.</span>
          </h2>

          <div className="mt-12 grid items-center gap-10 rounded-3xl border border-[var(--border)] bg-[#07070b] p-10 md:grid-cols-[auto_1fr] md:p-14">
            <div
              aria-hidden
              className="relative mx-auto h-40 w-40 flex-none rounded-full bg-gradient-to-br from-[#00ffd1] via-[#7ab8ff] to-[#ff2dd1] p-[2px] md:h-48 md:w-48"
            >
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[#07070b] text-4xl font-semibold tracking-tight">
                <span className="text-gradient">SO</span>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
                Sholanke Precious Oyindamola
              </h3>
              <div className="mt-1 text-sm uppercase tracking-[0.16em] text-[var(--accent)]">
                Founder &amp; CEO
              </div>
              <p className="mt-5 text-[var(--foreground)]/90">
                A passionate technology entrepreneur dedicated to building
                impactful digital solutions that empower individuals,
                organizations, and communities through innovation and
                technology.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-medium text-black transition-shadow hover:shadow-[0_0_32px_-8px_rgba(0,255,209,0.85)]"
                >
                  Get in touch
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--border)] px-5 text-sm transition-colors hover:border-[var(--accent)]/60"
                >
                  What we build
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
