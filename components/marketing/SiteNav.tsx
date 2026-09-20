"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const PRODUCT_LINKS = [
  { label: "Semantic Graph", href: "#how-it-works", desc: "Business concepts, mapped and linked" },
  { label: "Validation", href: "#how-it-works", desc: "Verify meaning against real behavior" },
  { label: "AI Panel", href: "/panel", desc: "Ask questions grounded in your data" },
];

const SOLUTIONS_LINKS = [
  { label: "Enterprise AI", href: "#how-it-works", desc: "Ground copilots in business logic" },
  { label: "Compliance", href: "#how-it-works", desc: "Citable, auditable answers" },
];

const RESOURCES_LINKS = [
  { label: "Documentation", href: "#how-it-works", desc: "Guides and API reference" },
  { label: "Blog", href: "#how-it-works", desc: "Product updates and insights" },
];

// Flat links that sit between the dropdowns in the desktop bar.
const FLAT_LINKS = [
  { label: "Customers", href: "#customers" },
  { label: "Pricing", href: "#tiers" },
  { label: "About", href: "#about" },
];

function NavDropdown({
  label,
  items,
}: {
  label: string;
  items: { label: string; href: string; desc: string }[];
}) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1 text-base text-muted-foreground transition-colors hover:text-foreground">
        {label}
        <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" aria-hidden="true" />
      </button>
      <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
        <div className="rounded-lg border border-border bg-popover p-2 shadow-lg">
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="block rounded-md px-3 py-2 transition-colors hover:bg-secondary"
            >
              <span className="block text-sm font-medium text-foreground">{item.label}</span>
              <span className="block text-2xs text-muted-foreground">{item.desc}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

// Mobile equivalent of NavDropdown: hover has no meaning on touch, so the
// group renders expanded — every link stays reachable without a second tap.
function MobileGroup({
  label,
  items,
  onNavigate,
}: {
  label: string;
  items: { label: string; href: string; desc: string }[];
  onNavigate: () => void;
}) {
  return (
    <div className="flex flex-col gap-1 border-b border-border pb-3">
      <p className="text-2xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </p>
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          onClick={onNavigate}
          className="rounded-md px-2 py-2 transition-colors hover:bg-secondary"
        >
          <span className="block text-sm font-medium text-foreground">{item.label}</span>
          <span className="block text-2xs text-muted-foreground">{item.desc}</span>
        </a>
      ))}
    </div>
  );
}

export function SiteNav() {
  const [open, setOpen] = useState(false);

  // The drawer overlays the page, so the body behind it must not scroll.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex shrink-0 items-center" onClick={close}>
          <Image
            src="/logo.png"
            alt="Matsya — Meaning Powers Progress"
            width={160}
            height={40}
            priority
            className="h-7 w-auto sm:h-8"
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Primary">
          <NavDropdown label="Product" items={PRODUCT_LINKS} />
          <NavDropdown label="Solutions" items={SOLUTIONS_LINKS} />
          <a href="#customers" className="text-base text-muted-foreground transition-colors hover:text-foreground">
            Customers
          </a>
          <a href="#tiers" className="text-base text-muted-foreground transition-colors hover:text-foreground">
            Pricing
          </a>
          <NavDropdown label="Resources" items={RESOURCES_LINKS} />
          <a href="#about" className="text-base text-muted-foreground transition-colors hover:text-foreground">
            About
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <Button variant="outline" size="sm" asChild className="hidden sm:inline-flex">
            <Link href="/panel">Log in</Link>
          </Button>
          <Button variant="accent" size="sm" asChild className="hidden sm:inline-flex">
            <Link href="/panel">
              Get Started
              <ChevronDown className="ml-2 h-3.5 w-3.5 -rotate-90" aria-hidden="true" />
            </Link>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
          >
            {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer — carries the full desktop nav, nothing dropped. */}
      {open ? (
        <div
          id="mobile-nav"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden"
        >
          <nav className="container flex flex-col gap-3 py-4" aria-label="Mobile">
            <MobileGroup label="Product" items={PRODUCT_LINKS} onNavigate={close} />
            <MobileGroup label="Solutions" items={SOLUTIONS_LINKS} onNavigate={close} />
            <MobileGroup label="Resources" items={RESOURCES_LINKS} onNavigate={close} />
            <div className="flex flex-col gap-1 border-b border-border pb-3">
              {FLAT_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={close}
                  className="rounded-md px-2 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2 sm:hidden">
              <Button variant="outline" asChild onClick={close}>
                <Link href="/panel">Log in</Link>
              </Button>
              <Button variant="accent" asChild onClick={close}>
                <Link href="/panel">
                  Get Started
                  <ChevronDown className="ml-2 h-3.5 w-3.5 -rotate-90" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
