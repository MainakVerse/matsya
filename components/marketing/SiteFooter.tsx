"use client";

import Image from "next/image";
import { ArrowRight, ChevronDown, Globe } from "lucide-react";

// The footer is always dark violet regardless of theme, so it owns its own
// literal colors instead of reading the light/dark tokens from globals.css.

type FooterLink = { label: string; href: string; badge?: string };

const LINK_COLUMNS: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Product",
    links: [
      { label: "Overview", href: "#how-it-works" },
      { label: "Semantic Graph", href: "#how-it-works" },
      { label: "Integrations", href: "#how-it-works" },
      { label: "Security", href: "#how-it-works" },
      { label: "Pricing", href: "#tiers" },
      { label: "What's New", href: "#how-it-works" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Data & Analytics", href: "#how-it-works" },
      { label: "Finance", href: "#how-it-works" },
      { label: "Operations", href: "#how-it-works" },
      { label: "IT & Security", href: "#how-it-works" },
      { label: "Knowledge Management", href: "#how-it-works" },
      { label: "Customer Success", href: "#how-it-works" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Documentation", href: "#how-it-works" },
      { label: "Case Studies", href: "#customers" },
      { label: "Blogs & Insights", href: "#how-it-works" },
      { label: "Webinars", href: "#how-it-works" },
      { label: "Whitepapers", href: "#how-it-works" },
      { label: "Help Center", href: "#faq" },
    ],
  },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Cookie Preferences", href: "#" },
  { label: "Responsible AI", href: "#" },
];

const SOCIALS: { label: string; href: string; path: string }[] = [
  {
    label: "LinkedIn",
    href: "#",
    path: "M4.98 3.5a2.5 2.5 0 1 1-.02 5 2.5 2.5 0 0 1 .02-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.06c.53-1 1.83-2.06 3.76-2.06C21.6 8.58 23 10.9 23 14.34V21h-4v-5.9c0-1.41-.03-3.22-1.96-3.22-1.97 0-2.27 1.53-2.27 3.11V21h-4V9Z",
  },
  {
    label: "X",
    href: "#",
    path: "M17.53 3h3.06l-6.69 7.64L21.75 21h-5.9l-4.62-6.04L5.94 21H2.88l7.15-8.17L2.25 3h6.05l4.18 5.52L17.53 3Zm-1.07 16.13h1.7L7.62 4.78H5.8l10.66 14.35Z",
  },
  {
    label: "YouTube",
    href: "#",
    path: "M21.58 7.19a2.76 2.76 0 0 0-1.94-1.95C17.9 4.77 12 4.77 12 4.77s-5.9 0-7.64.47a2.76 2.76 0 0 0-1.94 1.95A28.9 28.9 0 0 0 2 12a28.9 28.9 0 0 0 .42 4.81 2.76 2.76 0 0 0 1.94 1.95c1.74.47 7.64.47 7.64.47s5.9 0 7.64-.47a2.76 2.76 0 0 0 1.94-1.95A28.9 28.9 0 0 0 22 12a28.9 28.9 0 0 0-.42-4.81ZM10.1 15.35V8.65L15.8 12l-5.7 3.35Z",
  },
  {
    label: "GitHub",
    href: "#",
    path: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85l-.01 2.75c0 .26.18.58.69.48A10 10 0 0 0 12 2Z",
  },
];

/** Decorative flowing lines in the lower-right of the footer. */
function WaveLines() {
  return (
    <svg
      className="pointer-events-none absolute bottom-0 right-0 h-[46%] w-[72%] text-indigo-400/25"
      viewBox="0 0 800 260"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {Array.from({ length: 14 }).map((_, i) => (
        <path
          key={i}
          d={`M0 ${188 + i * 5} C 180 ${150 + i * 6}, 300 ${96 + i * 7}, 470 ${92 + i * 6} S 690 ${150 + i * 5}, 800 ${60 + i * 8}`}
          stroke="currentColor"
          strokeWidth="0.75"
          opacity={1 - i * 0.045}
        />
      ))}
    </svg>
  );
}

export function SiteFooter() {
  // min-h (not h) so the stacked mobile layout can grow past 50vh instead of
  // overflowing a hard height.
  return (
    <footer className="relative flex min-h-[50vh] flex-col overflow-hidden rounded-t-3xl bg-[#160d33] text-white">
      {/* Violet glow washing down from the top edge. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[70%]"
        style={{
          background:
            "radial-gradient(120% 100% at 50% 0%, #5b2fc9 0%, #3a1d8e 28%, #22124f 58%, transparent 100%)",
        }}
        aria-hidden="true"
      />
      <WaveLines />

      <div className="container relative flex-1 py-10 md:py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)_minmax(0,1.15fr)] lg:gap-10">
          {/* Brand */}
          <div className="max-w-sm">
            {/* White-on-dark wordmark — the nav's /logo.png is the dark variant. */}
            <Image
              src="/logo-dark.png"
              alt="Matsya"
              width={434}
              height={145}
              className="h-12 w-auto"
            />
            <p className="mt-5 text-[15px] leading-6 text-white/70">
              Grounding enterprise AI in real business logic. Secure, trusted and built for the
              way your business works.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3">
            {LINK_COLUMNS.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <h2 className="font-heading text-lg text-white">{column.heading}</h2>
                <ul className="mt-3 space-y-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-flex items-center gap-2 text-[15px] text-white/75 transition-colors hover:text-white"
                      >
                        {link.label}
                        {link.badge ? (
                          <span className="rounded bg-indigo-500 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                            {link.badge}
                          </span>
                        ) : null}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Newsletter */}
          <div className="lg:border-l lg:border-white/15 lg:pl-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/70">
              Stay Ahead
            </p>
            <h2 className="mt-3 font-heading text-2xl leading-tight text-white">
              Insights that add meaning.
            </h2>
            <p className="mt-2 text-[15px] leading-6 text-white/70">
              Get the latest on enterprise AI, semantic data and product updates.
            </p>

            <form
              className="mt-4 flex overflow-hidden rounded-md border border-white/25 bg-white/5"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="footer-email" className="sr-only">
                Business email
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder="Enter your business email"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/60 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex w-14 shrink-0 items-center justify-center bg-indigo-600 transition-colors hover:bg-indigo-500"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </form>

            <label className="mt-3 flex items-start gap-2 text-[13px] text-white/75">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 shrink-0 rounded-sm border border-white/40 bg-transparent accent-indigo-500"
              />
              I agree to receive product updates and insights.
            </label>

            <div className="mt-5 flex items-center gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legal bar */}
      <div className="relative mt-auto border-t border-white/10 bg-[#100a24]">
        <div className="container flex flex-col items-center gap-3 py-4 text-sm text-white/70 lg:flex-row lg:justify-between">
          <p>© {new Date().getFullYear()} Matsya. All rights reserved.</p>

          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            {LEGAL_LINKS.map((link, i) => (
              <span key={link.label} className="flex items-center gap-3">
                {i > 0 ? <span className="text-white/25">|</span> : null}
                <a href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </a>
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>India</span>
            <span className="text-white/25">|</span>
            <button className="flex items-center gap-1 transition-colors hover:text-white">
              Global
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
