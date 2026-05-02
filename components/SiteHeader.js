import Link from "next/link";
import { site } from "@/content/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#tracks", label: "Focus" },
  { href: "#skills", label: "Skills" },
  { href: "#cv", label: "Résumés" },
  { href: "#contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="fixed top-0 right-0 left-0 z-40 border-b border-white/[0.06] bg-[var(--bg)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:h-16 sm:px-8">
        <Link
          href="#top"
          className="font-mono text-sm font-semibold tracking-tight text-white transition hover:text-[var(--accent)]"
        >
          {site.name}
          <span className="text-[var(--muted)]">.</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-[var(--muted)] transition hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <details className="relative md:hidden">
            <summary className="list-none cursor-pointer rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-white marker:hidden [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <div className="absolute right-0 mt-2 w-48 rounded-xl border border-white/10 bg-[var(--bg-elevated)] py-2 shadow-xl">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block px-4 py-2.5 text-sm text-[var(--muted)] transition hover:bg-white/[0.06] hover:text-white"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </details>
          <Link
            href={site.cv.programming}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/10 sm:inline-block"
          >
            CV
          </Link>
          <Link
            href="#contact"
            className="rounded-full bg-gradient-to-r from-teal-400 to-emerald-400 px-3 py-2 text-xs font-semibold text-[#042f2e] shadow-[0_0_24px_rgba(45,212,191,0.25)] transition hover:brightness-110 sm:px-4"
          >
            Let&apos;s talk
          </Link>
        </div>
      </div>
    </header>
  );
}
