import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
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

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image src="/logo.png" alt="Matsya — Meaning Powers Progress" width={160} height={40} priority className="h-8 w-auto" />
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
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
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="outline" size="sm" asChild>
            <Link href="/panel">Log in</Link>
          </Button>
          <Button variant="accent" size="sm" asChild>
            <Link href="/panel">
              Get Started
              <ChevronDown className="ml-2 h-3.5 w-3.5 -rotate-90" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
