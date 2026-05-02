import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { site } from "@/content/site";

export default function Home() {
  return (
    <div id="top" className="relative min-h-screen">
      <div className="grain" aria-hidden />
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
        <div className="glow-orb -left-32 top-20 h-72 w-72 bg-teal-500" />
        <div className="glow-orb right-0 top-1/3 h-96 w-96 bg-orange-500/80" />
        <div className="glow-orb bottom-20 left-1/3 h-64 w-64 bg-violet-600/60" />
      </div>

      <SiteHeader />

      <main className="relative pt-24">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:pb-28">
          <div className="order-2 lg:order-1">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Portfolio</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-teal-300 via-white to-orange-200 bg-clip-text text-transparent">
                {site.name}
              </span>
            </h1>
            <p className="mt-2 text-lg text-[var(--muted)] sm:text-xl">{site.role}</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)]">{site.tagline}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#tracks"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--bg)] transition hover:bg-teal-100"
              >
                How I work
              </Link>
              <Link
                href={site.cv.programming}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:border-[var(--accent)]/50 hover:bg-white/[0.04]"
              >
                Programming CV
              </Link>
              <Link
                href={site.cv.sqa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:border-orange-400/50 hover:bg-white/[0.04]"
              >
                SQA CV
              </Link>
            </div>
          </div>

          <div className="relative order-1 flex justify-center lg:order-2 lg:justify-end">
            <div
              className="absolute top-1/2 left-1/2 -z-10 h-[min(100vw,420px)] w-[min(100vw,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal-400/20 shadow-[0_0_60px_rgba(45,212,191,0.15)] animate-pulse-soft"
              aria-hidden
            />
            <div
              className="relative aspect-[3/4] w-full max-w-[320px] overflow-hidden rounded-2xl border border-white/10 bg-[var(--bg-elevated)] shadow-2xl sm:max-w-[380px] animate-float"
            >
              <Image
                src={site.portrait}
                alt={`${site.name} — professional portrait`}
                width={760}
                height={1013}
                className="h-full w-full object-cover object-top"
                priority
                sizes="(max-width: 1024px) 90vw, 380px"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg)]/90 via-transparent to-transparent" />
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 border-t border-white/[0.06] bg-[var(--bg-elevated)]/50 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-orange-300">Mindset</h2>
            <p className="mt-4 max-w-3xl text-2xl font-medium leading-snug text-white sm:text-3xl">
              Precision with personality. Momentum with standards.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {site.about.map((p) => (
                <p key={p.slice(0, 24)} className="text-base leading-relaxed text-[var(--muted)]">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Dual tracks */}
        <section id="tracks" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Two lenses</h2>
            <p className="mt-4 max-w-2xl text-2xl font-semibold text-white">Build it right. Prove it holds.</p>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <article className="group rounded-2xl border border-white/[0.08] bg-gradient-to-br from-teal-500/10 to-transparent p-8 transition hover:border-teal-400/30">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-500/20 font-mono text-teal-300">
                    {"</>"}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{site.tracks.dev.title}</h3>
                    <p className="text-sm text-[var(--muted)]">{site.tracks.dev.subtitle}</p>
                  </div>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-[var(--muted)]">
                  {site.tracks.dev.points.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />
                      {x}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="group rounded-2xl border border-white/[0.08] bg-gradient-to-br from-orange-500/10 to-transparent p-8 transition hover:border-orange-400/30">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/20 font-mono text-orange-200">
                    QA
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{site.tracks.qa.title}</h3>
                    <p className="text-sm text-[var(--muted)]">{site.tracks.qa.subtitle}</p>
                  </div>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-[var(--muted)]">
                  {site.tracks.qa.points.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                      {x}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-violet-300">Toolkit</h2>
            <p className="mt-4 text-2xl font-semibold text-white">Stack &amp; practice</p>
            <div className="mt-10 grid gap-10 lg:grid-cols-2">
              <div>
                <h3 className="text-sm font-medium text-teal-300/90">Development</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {site.skills.dev.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-teal-500/25 bg-teal-500/5 px-4 py-1.5 text-sm text-teal-100/90"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-orange-300/90">Quality assurance</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {site.skills.qa.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-orange-500/25 bg-orange-500/5 px-4 py-1.5 text-sm text-orange-100/90"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CV */}
        <section id="cv" className="scroll-mt-24 bg-[var(--bg-elevated)]/40 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Résumés</h2>
            <p className="mt-4 max-w-2xl text-2xl font-semibold text-white">Pick the story that fits the role.</p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <a
                href={site.cv.programming}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-white/10 bg-[var(--bg)] p-8 transition hover:border-teal-400/40 hover:shadow-[0_0_40px_rgba(45,212,191,0.12)]"
              >
                <span className="font-mono text-xs text-teal-400">PDF</span>
                <span className="mt-3 text-xl font-semibold text-white group-hover:text-teal-200">Programming CV</span>
                <span className="mt-2 text-sm text-[var(--muted)]">Engineering focus — open in browser or download.</span>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-teal-300">
                  Open file
                  <span aria-hidden className="transition group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </a>
              <a
                href={site.cv.sqa}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-white/10 bg-[var(--bg)] p-8 transition hover:border-orange-400/40 hover:shadow-[0_0_40px_rgba(251,146,60,0.12)]"
              >
                <span className="font-mono text-xs text-orange-400">PDF</span>
                <span className="mt-3 text-xl font-semibold text-white group-hover:text-orange-200">SQA CV</span>
                <span className="mt-2 text-sm text-[var(--muted)]">Quality focus — open in browser or download.</span>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-orange-300">
                  Open file
                  <span aria-hidden className="transition group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Contact</h2>
            <p className="mt-4 text-2xl font-semibold text-white">Let&apos;s build something solid.</p>
            <p className="mt-3 text-[var(--muted)]">{site.location}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--bg)] transition hover:bg-teal-100"
              >
                Email {site.name}
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/[0.06]"
              >
                LinkedIn
              </a>
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/[0.06]"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/[0.06] py-10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center text-sm text-[var(--muted)] sm:flex-row sm:px-8 sm:text-left">
            <p>
              © {new Date().getFullYear()} {site.name}. Crafted with Next.js.
            </p>
            <div className="flex gap-6">
              <Link href={site.cv.programming} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Dev CV
              </Link>
              <Link href={site.cv.sqa} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                SQA CV
              </Link>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
