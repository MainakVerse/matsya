"use client";

import { useState } from "react";
import {
  Search,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  ArrowRight,
  FileText,
  PlayCircle,
  Users,
  BookOpen,
} from "lucide-react";

const FAQS = [
  {
    q: "What is Matsya and how is it different from a generic AI tool?",
    a: "Matsya is a semantic-preservation layer for the enterprise. It captures the business meaning behind your data, decisions and processes, so your AI systems understand the why — not just the what. Unlike generic AI tools, Matsya grounds answers in your own business logic, with citations, verification and human oversight.",
  },
  {
    q: "Do we need to replace our existing tools like ADF, Fabric, Glue or Snowflake?",
    a: "No. Matsya sits alongside your existing stack and connects to it. Your pipelines, warehouses and BI tools keep running exactly as they do today — Matsya adds the meaning layer on top, so nothing has to be rebuilt or migrated.",
  },
  {
    q: "How does Matsya capture business context?",
    a: "Matsya listens at the point of change — meetings, ITSM tickets, documents and business applications. It converts what it captures into structured business logic, which your experts review and approve before it enters the graph.",
  },
  {
    q: "How do you ensure the accuracy of AI-generated answers?",
    a: "Every answer passes a deterministic, non-AI verification gate that checks it against structured rules, policies and data consistency. Answers arrive cited and traceable to their original record, and critical knowledge is approved by a human before publication.",
  },
  {
    q: "Is our data secure? Do you train on our data?",
    a: "No raw data leaves your environment, and we never train models on your data. Matsya models meaning, not sensitive records — identity and sensitive fields stay protected, with enterprise-grade security and compliance throughout.",
  },
  {
    q: "Who can use Matsya within our organization?",
    a: "Data and analytics teams, finance and operations, compliance and audit, and business leaders. Access is role-scoped, so each person sees the objects and context their role permits — with full audit trails on every change.",
  },
  {
    q: "How is pricing structured?",
    a: "Pricing scales with the number of connected systems and governed objects, not per seat — so adding users across the business never penalises you. We will size a plan with you against your actual stack during evaluation.",
  },
  {
    q: "How long does it take to get started?",
    a: "Most teams connect their first systems and see a populated semantic graph within two weeks. A focused pilot on one domain — typically finance or operations — runs in about 30 days end to end.",
  },
  {
    q: "Can we try Matsya before committing?",
    a: "Yes. We run a scoped pilot on one business domain using your own systems and data, so you evaluate Matsya against real work rather than a sandbox demo.",
  },
  {
    q: "Where can I learn more or see a live demo?",
    a: "Book a call with our team for a live walkthrough tailored to your stack, or explore the documentation and resource centre below for guides, APIs and case studies.",
  },
];

const RESOURCES = [
  { icon: FileText, title: "Documentation", desc: "Guides, APIs and integration details", cta: "Explore Docs" },
  { icon: PlayCircle, title: "Watch a Demo", desc: "See Matsya in action in 15 minutes", cta: "Watch Now" },
  { icon: Users, title: "Talk to Sales", desc: "Discuss your use case with our team", cta: "Book a Call" },
  { icon: BookOpen, title: "Resource Center", desc: "Whitepapers, case studies and more", cta: "Visit Resources" },
];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      className="flex w-full flex-col bg-background py-10 lg:max-h-[98vh] lg:min-h-[98vh] lg:overflow-hidden lg:pb-4 lg:pt-3"
    >
      <div className="container flex min-h-0 flex-col gap-5 lg:h-full lg:gap-3">
        {/* Row 1 — intro rail + accordion */}
        <div className="grid min-h-0 grid-cols-1 gap-5 lg:flex-1 lg:overflow-hidden lg:grid-cols-[0.82fr_2fr]">
          {/* Left rail */}
          <div className="flex min-h-0 flex-col gap-3 lg:overflow-hidden lg:border-r lg:border-border lg:pr-5">
            <div className="flex shrink-0 flex-col gap-2">
              <span className="flex w-fit items-center gap-2 text-2xs font-semibold uppercase tracking-[0.2em] text-foreground/70">
                FAQ
                <span className="h-px w-8 bg-primary/40" aria-hidden="true" />
              </span>
              <h2 className="font-heading text-[1.6rem] font-bold leading-[1.1] tracking-tight text-primary sm:text-[1.75rem] xl:text-[2rem]">
                Questions?
                <br />
                We&rsquo;ve got <span className="italic text-accent">answers.</span>
              </h2>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                Everything you need to know about Matsya — how it works, how it fits with your
                stack, security, pricing and more.
              </p>
            </div>

            {/* Search */}
            <div className="flex shrink-0 items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-2">
              <Search className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
              <span className="truncate text-[13px] text-muted-foreground">Search FAQs…</span>
            </div>

            {/* Contact card */}
            <div className="flex shrink-0 flex-col gap-2 rounded-xl border border-primary/40 bg-secondary/30 p-3 shadow-lg shadow-primary/10">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent" aria-hidden="true">
                <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <p className="text-[14px] font-bold leading-tight text-foreground">
                Still have questions?
              </p>
              <p className="text-[12px] leading-relaxed text-muted-foreground">
                Talk to our team. We&rsquo;re here to help you evaluate Matsya for your
                organization.
              </p>
              <span className="flex items-center justify-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-[13px] font-semibold text-accent-foreground">
                Talk to an Expert
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Accordion */}
          <ul className="flex min-h-0 flex-col gap-1 lg:overflow-hidden">
            {FAQS.map((f, i) => {
              const isOpen = i === open;
              return (
                <li
                  key={f.q}
                  className={`shrink-0 rounded-lg ${isOpen ? "bg-secondary/40" : ""}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center gap-3 px-3 py-2 text-left"
                  >
                    <span
                      className={`shrink-0 font-heading text-[12px] font-bold tabular-nums ${
                        isOpen ? "text-accent" : "text-muted-foreground"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      // Truncating only makes sense in the height-locked desktop
                      // layout; on mobile the question wraps in full.
                      className={`min-w-0 flex-1 text-[13px] leading-tight lg:truncate ${
                        isOpen ? "font-semibold text-foreground" : "text-foreground/90"
                      }`}
                    >
                      {f.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen ? (
                    <p className="px-3 pb-2.5 pl-10 text-[12px] leading-relaxed text-muted-foreground sm:pl-[3.25rem]">
                      {f.a}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Row 2 — more ways to get started */}
        <div className="grid shrink-0 grid-cols-1 items-center gap-4 rounded-xl border border-primary/40 bg-secondary/20 px-4 py-3 shadow-lg shadow-primary/10 lg:grid-cols-[0.9fr_2.4fr]">
          <div className="flex flex-col gap-1">
            <span className="flex w-fit items-center gap-2 text-2xs font-semibold uppercase tracking-[0.2em] text-foreground/70">
              Need more help?
              <span className="h-px w-6 bg-primary/40" aria-hidden="true" />
            </span>
            <p className="font-heading text-[1.05rem] font-bold leading-tight text-primary">
              More ways to get started.
            </p>
            <p className="text-[12px] leading-tight text-muted-foreground">
              Explore resources, book a demo, or talk to our team.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 xs:grid-cols-2 lg:grid-cols-4">
            {RESOURCES.map((r) => (
              <div
                key={r.title}
                className="flex min-w-0 flex-col gap-1 rounded-lg border border-border bg-card px-2.5 py-2"
              >
                <div className="flex items-center gap-1.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-accent/10 text-accent" aria-hidden="true">
                    <r.icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="truncate text-[12px] font-bold leading-tight text-foreground">
                    {r.title}
                  </p>
                </div>
                <p className="text-[11px] leading-tight text-muted-foreground">{r.desc}</p>
                <span className="flex items-center gap-1 text-[11px] font-semibold text-accent">
                  {r.cta}
                  <ArrowRight className="h-2.5 w-2.5" aria-hidden="true" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
