import Image from "next/image";
import { Database, FileText, AlertTriangle } from "lucide-react";

const SOURCES = [
  { icon: Database, label: "ERP", desc: "Finance Data" },
  { icon: FileText, label: "CRM", desc: "Customer Data" },
  { icon: BarIcon, label: "Data Warehouse", desc: "Aggregates" },
  { icon: TableIcon, label: "Spreadsheets", desc: "Adjustments" },
  { icon: FileText, label: "Docs & Wiki", desc: "Policies / SOPs" },
];

function BarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path d="M3 3v18h18" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 16v-4M12 16V8M17 16v-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TableIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M3 15h18M9 3v18" />
    </svg>
  );
}

export function ProblemSection() {
  return (
    <section className="w-full bg-background py-10">
      <div className="container grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
        {/* Left: copy */}
        <div className="flex flex-col gap-5">
          <span className="flex w-fit items-center gap-2 text-sm font-semibold uppercase tracking-widest text-accent">
            The Problem <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
          </span>
          <h2 className="text-balance font-heading text-[1.75rem] font-semibold leading-[1.1] tracking-tight text-primary sm:text-4xl lg:text-5xl xl:text-6xl">
            Your stack knows what and where,
            <br />
            but forgot <span className="italic text-accent">why.</span>
          </h2>
          <p className="max-w-xl text-balance text-lg text-muted-foreground">
            Enterprise AI can access your data, but without the business logic and intent behind
            it, it makes confident mistakes.
          </p>

          <div className="max-w-xl rounded-xl border-l-4 border-accent bg-secondary/60 p-5">
            <p className="mb-1 text-xs13 font-semibold uppercase tracking-wide text-accent">
              A Real-World Failure
            </p>
            <p className="mb-1 font-semibold text-foreground">AI gave Finance the wrong revenue number.</p>
            <p className="text-sm text-muted-foreground">
              The CFO asked, &ldquo;What&rsquo;s our subscription revenue for Q3?&rdquo; The AI
              returned ₹48.2M, but the correct number was ₹52.6M.
            </p>
          </div>
        </div>

        {/* Right: mockup */}
        <div className="flex justify-center">
          {/* Below sm the two panes stack: side by side they'd squeeze the chat
              card past the point where its numbers and badges stay readable. */}
          <div className="grid w-full max-w-xl grid-cols-1 items-start gap-3 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            {/* Sources stack — a grid while stacked, a column once beside the chat. */}
            <div className="grid grid-cols-2 gap-2 xs:grid-cols-3 sm:flex sm:flex-col">
              {SOURCES.map((s) => (
                <div
                  key={s.label}
                  className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-2.5 shadow-sm"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
                    <s.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs13 font-semibold text-foreground">{s.label}</p>
                    <p className="truncate text-2xs text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat card */}
            <div className="flex flex-col gap-3">
              <div className="rounded-2xl border border-border bg-card p-4 shadow-lg">
                <div className="mb-3 flex items-center border-b border-border pb-3">
                  <Image src="/logo.png" alt="Matsya AI" width={120} height={40} className="h-6 w-auto object-contain" />
                </div>

                <div className="mb-3 flex justify-end">
                  <span className="rounded-full bg-accent px-3 py-1.5 text-xs13 text-accent-foreground">
                    What&rsquo;s our subscription revenue for Q3?
                  </span>
                </div>

                <div className="rounded-lg border border-border bg-secondary/40 p-3">
                  <p className="mb-2 text-xs13 font-medium text-muted-foreground">
                    Subscription revenue (Q3)
                  </p>
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-2xl font-semibold text-foreground">₹48.2M</span>
                    <span className="rounded-full bg-accent/10 px-2 py-0.5 text-2xs font-semibold text-accent">
                      AI Answer
                    </span>
                  </div>
                  <p className="mb-3 text-2xs text-muted-foreground">
                    Sources: finance_db.revenue | updated 2 hours ago
                  </p>

                  <div className="mb-3 flex gap-2 rounded-md border border-destructive/30 bg-destructive/5 p-2.5">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
                    <div>
                      <p className="text-2xs font-semibold text-destructive">
                        This answer may be incomplete
                      </p>
                      <p className="text-2xs text-muted-foreground">
                        No business logic or derivation rules were found for &ldquo;subscription
                        revenue&rdquo;. Using raw field: revenue_amount.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="rounded-md border border-border bg-card px-3 py-1.5 text-2xs font-semibold text-foreground">
                      Show sources
                    </button>
                    <button className="rounded-md bg-accent px-3 py-1.5 text-2xs font-semibold text-accent-foreground">
                      Try again
                    </button>
                  </div>
                </div>
              </div>

              <p className="text-right text-xs italic text-muted-foreground">
                &ldquo;It had the data. It just didn&rsquo;t know the business logic.&rdquo;
                <br />
                <span className="not-italic">— Head of Finance</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
