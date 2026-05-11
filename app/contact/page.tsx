import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with SpectrumTech. Based in Abuja, Nigeria — we build digital solutions that bring dreams to life.",
};

const channels = [
  {
    label: "General",
    address: "info@spectrumtech.com",
    note: "Project enquiries, partnerships, and everything else.",
    href: "mailto:info@spectrumtech.com",
  },
  {
    label: "Phone",
    address: "0813 282 8531",
    note: "Mon–Fri, 09:00–18:00 WAT.",
    href: "tel:+2348132828531",
  },
  {
    label: "Location",
    address: "Abuja, Nigeria",
    note: "Working with clients across Africa and beyond.",
    href: "#",
  },
];

export default function ContactPage() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden border-b border-[var(--border)]/60">
        <div className="spectrum-grid absolute inset-0" aria-hidden />
        <div className="relative mx-auto w-full max-w-6xl px-6 py-24">
          <span className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            Contact
          </span>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
            Let&apos;s build something <br />
            <span className="text-gradient">amazing together.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[var(--muted)]">
            Have an idea, project, or vision you want to bring to life?
            SpectrumTech is ready to help you create innovative digital
            solutions that make an impact.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-24">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <form
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/60 p-8 md:p-10"
            action="mailto:info@spectrumtech.com"
            method="post"
            encType="text/plain"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="name" label="Your name" placeholder="Your full name" />
              <Field
                id="email"
                type="email"
                label="Email"
                placeholder="you@email.com"
              />
              <Field
                id="organization"
                label="Organization"
                placeholder="Your company or project name"
              />
              <Field
                id="phone"
                label="Phone (optional)"
                placeholder="0800 000 0000"
              />
            </div>
            <div className="mt-6">
              <label
                htmlFor="message"
                className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]"
              >
                Tell us about your project
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="I'm building a platform for X. It's for Y. Here's what I have so far…"
                className="mt-2 w-full resize-none rounded-xl border border-[var(--border)] bg-[#07070b] px-4 py-3 text-sm placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)]/60 focus:outline-none"
              />
            </div>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[var(--muted)]">
                We reply within one business day. Promise.
              </p>
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-medium text-black transition-shadow hover:shadow-[0_0_40px_-8px_rgba(0,255,209,0.85)]"
              >
                Send message
                <span aria-hidden>→</span>
              </button>
            </div>
          </form>

          <div className="space-y-6">
            <div className="rounded-2xl border border-[var(--border)] bg-[#07070b] p-8">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Contact information
              </h2>
              <ul className="mt-6 space-y-5">
                {channels.map((channel) => (
                  <li key={channel.label}>
                    <div className="text-xs uppercase tracking-wider text-[var(--accent)]">
                      {channel.label}
                    </div>
                    <a
                      href={channel.href}
                      className="mt-1 block text-base font-medium transition-colors hover:text-[var(--accent)]"
                    >
                      {channel.address}
                    </a>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      {channel.note}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[#07070b] p-8">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                What happens next
              </h2>
              <ol className="mt-6 space-y-4 text-sm">
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-[var(--accent)]">
                    01
                  </span>
                  <span>
                    We read your message and reply within one business day.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-[var(--accent)]">
                    02
                  </span>
                  <span>
                    A 30-minute call to understand your idea, users, and
                    timeline.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-[var(--accent)]">
                    03
                  </span>
                  <span>
                    A written proposal with scope, timeline, and a clear next
                    step.
                  </span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({
  id,
  label,
  placeholder,
  type = "text",
}: {
  id: string;
  label: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[#07070b] px-4 py-3 text-sm placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)]/60 focus:outline-none"
      />
    </div>
  );
}
