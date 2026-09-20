import {
  Video,
  Sparkles,
  FileText,
  Workflow,
  LayoutGrid,
  ArrowRight,
  Send,
} from "lucide-react";

// Step 01 — the sources Matsya listens to.
const SOURCES = [
  { icon: Video, label: "Meetings", desc: "Teams, Zoom, Meet" },
  { icon: Sparkles, label: "ITSM", desc: "ServiceNow, Jira" },
  { icon: FileText, label: "Documents", desc: "Confluence, SharePoint" },
  { icon: Workflow, label: "Data Systems", desc: "ADF, Fabric, Glue, Data Studio, Snowflake" },
  { icon: LayoutGrid, label: "Business Apps", desc: "ERP, CRM, HRMS" },
  { icon: FileText, label: "And more", desc: "APIs, Databases, Files" },
];

const KEY_POINTS = [
  "New revenue recognition logic for annual subscriptions",
  "Implementation target: Q4",
  "Depends on Finance approval (FP-342)",
  "Action: Update pricing policy document",
];

// Step 03 — provenance for the grounded answer.
const CITATIONS = [
  { icon: FileText, kind: "Business Rule", title: "Revenue Recognition Policy v2.1", meta: "Effective 12 Aug 2024" },
  { icon: Video, kind: "Meeting", title: "Product Roadmap Sync", meta: "16 Sep 2024 · Teams" },
  { icon: Sparkles, kind: "ITSM Ticket", title: "INC0014392", meta: "ServiceNow · In Progress" },
];

function StepHeader({ n, title, sub }: { n: string; title: string; sub: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-heading text-base font-bold text-primary">
        {n}
      </span>
      <div className="min-w-0">
        <p className="font-heading text-xl font-bold leading-tight text-primary">{title}</p>
        <p className="text-[13px] text-muted-foreground">{sub}</p>
      </div>
    </div>
  );
}

export function HowItWorks() {
  // The 98vh lock fits three dense step cards side by side. Stacked on a
  // phone they need far more height, so the lock only applies from lg up.
  return (
    <section
      id="how-it-works"
      className="flex w-full flex-col bg-background py-10 lg:max-h-[98vh] lg:min-h-[98vh] lg:overflow-hidden lg:pb-6 lg:pt-2"
    >
      <div className="container flex flex-col gap-5 lg:h-full lg:gap-3">
        {/* Heading */}
        <div className="flex shrink-0 flex-col items-center gap-1 text-center">
          <span className="flex items-center gap-3 text-2xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span className="h-px w-8 bg-primary/40" aria-hidden="true" />
            How it works
            <span className="h-px w-8 bg-primary/40" aria-hidden="true" />
          </span>
          <h2 className="font-heading text-[1.6rem] font-bold leading-tight tracking-tight text-primary sm:text-[2rem]">
            From real work to real answers.
          </h2>
          <p className="text-[13px] text-muted-foreground sm:text-[15px]">
            Three simple steps to make your enterprise AI grounded in your business logic.
          </p>
        </div>

        {/* Three steps */}
        <div className="grid min-h-0 grid-cols-1 items-stretch gap-3 lg:flex-1 lg:overflow-hidden lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {/* 01 — Capture */}
          <div className="flex min-h-0 flex-col gap-2.5 rounded-xl border border-primary/40 bg-secondary/20 p-3.5 shadow-lg shadow-primary/10">
            <StepHeader n="01" title="Capture" sub="Meetings + ITSM (and more)" />
            <p className="text-[13px] leading-relaxed text-muted-foreground">
              Matsya captures business context at the point of change — from your meetings, ITSM
              tickets and existing systems.
            </p>
            <div className="grid min-h-0 grid-cols-1 items-start gap-2 xs:grid-cols-2">
              <div className="flex flex-col gap-1">
                {SOURCES.map((s) => (
                  <div key={s.label} className="flex items-start gap-1.5 rounded-md border border-border bg-card px-2 py-1.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary/10 text-primary" aria-hidden="true">
                      <s.icon className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold leading-tight text-foreground">{s.label}</p>
                      <p className="text-[11px] leading-tight text-muted-foreground">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                <div className="rounded-lg border border-border bg-card p-2">
                  <p className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-foreground">
                    <span className="flex h-4 w-4 items-center justify-center rounded bg-primary/10 text-primary" aria-hidden="true">
                      <Video className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                    Meeting Captured
                  </p>
                  <p className="text-[11px] font-semibold text-foreground">Product Roadmap Sync</p>
                  <p className="mb-1.5 text-[11px] text-muted-foreground">Mon, 16 Sep 2024 · 10:00 AM · 45 min</p>
                  <p className="text-[11px] font-semibold text-foreground">Key points</p>
                  <ul className="flex flex-col gap-0.5">
                    {KEY_POINTS.map((k) => (
                      <li key={k} className="flex gap-1 text-[11px] leading-tight text-muted-foreground">
                        <span aria-hidden="true">•</span>
                        {k}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-border bg-card p-2">
                  <p className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-foreground">
                    <span className="flex h-4 w-4 items-center justify-center rounded bg-primary/10 text-primary" aria-hidden="true">
                      <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                    ITSM Ticket Ingested
                  </p>
                  <div className="mb-1 flex items-center justify-between">
                    <p className="text-[11px] font-semibold text-primary">INC0014392</p>
                    <span className="rounded-full bg-warning/15 px-1.5 py-px text-[10px] font-semibold text-warning">
                      In Progress
                    </span>
                  </div>
                  <p className="mb-1 text-[11px] text-muted-foreground">Access request for Finance dataset</p>
                  <dl className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-0.5 text-[11px]">
                    {[
                      ["Priority", "High"],
                      ["Category", "Data Access"],
                      ["Raised by", "Arjun Mehta"],
                      ["Related to", "Finance Analytics Platform"],
                    ].map(([k, v]) => (
                      <div key={k} className="contents">
                        <dt className="text-muted-foreground">{k}</dt>
                        <dd className="truncate text-foreground">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden items-center justify-center text-primary/50 lg:flex" aria-hidden="true">
            <ArrowRight className="h-5 w-5" />
          </div>

          {/* 02 — Validate */}
          <div className="flex min-h-0 flex-col gap-2.5 rounded-xl border border-primary/40 bg-secondary/20 p-3.5 shadow-lg shadow-primary/10">
            <StepHeader n="02" title="Validate" sub="AI drafts, you confirm" />
            <p className="text-[13px] leading-relaxed text-muted-foreground">
              Matsya&rsquo;s AI converts captured content into structured business logic. You
              review, refine and approve — always in control.
            </p>
            <div className="rounded-lg border border-border bg-card p-2.5">
              <p className="mb-2 flex items-center gap-1.5 text-[13px] font-bold text-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                AI Drafts Business Logic
              </p>
              <div className="rounded-md border border-border p-2">
                <div className="mb-1.5 flex items-center justify-between">
                  <p className="text-[12px] font-semibold text-foreground">Draft Logic</p>
                  <span className="rounded-full bg-warning/15 px-1.5 py-px text-[10px] font-semibold text-warning">
                    Needs Review
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-foreground">Business Rule</p>
                <p className="mb-2 text-[11px] leading-tight text-muted-foreground">
                  Annual subscription revenue is recognized ratably over the service period,
                  excluding one-time implementation fees.
                </p>
                <div className="mb-1.5 flex flex-wrap items-center gap-1">
                  <span className="text-[11px] text-muted-foreground">Applies To</span>
                  {["Finance", "Revenue Recognition", "Annual Subscriptions"].map((t) => (
                    <span key={t} className="rounded-full bg-secondary px-1.5 py-px text-[10px] text-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex flex-col gap-0.5 border-t border-border pt-1.5 text-[11px]">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Source</span>
                    <span className="truncate text-foreground">Product Roadmap Sync (16 Sep 2024)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Related</span>
                    <span className="truncate text-foreground">INC0014392 (ServiceNow)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-2.5">
              <p className="mb-1.5 flex items-center gap-1.5 text-[13px] font-bold text-foreground">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary" aria-hidden="true">
                  SC
                </span>
                Send for Review
              </p>
              <p className="mb-1 text-[11px] text-muted-foreground">Comment (optional)</p>
              <p className="mb-2 rounded border border-border px-2 py-1.5 text-[11px] text-muted-foreground">
                Looks good. Please add exception for government contracts.
              </p>
              <div className="flex gap-2">
                <button className="flex-1 rounded-md border border-border px-2 py-1.5 text-[12px] font-semibold text-foreground">
                  Reject
                </button>
                <button className="flex-[2] rounded-md bg-primary px-2 py-1.5 text-[12px] font-semibold text-primary-foreground">
                  Confirm &amp; Add to Graph
                </button>
              </div>
            </div>
          </div>

          <div className="hidden items-center justify-center text-primary/50 lg:flex" aria-hidden="true">
            <ArrowRight className="h-5 w-5" />
          </div>

          {/* 03 — Query */}
          <div className="flex min-h-0 flex-col gap-2.5 rounded-xl border border-primary/40 bg-secondary/20 p-3.5 shadow-lg shadow-primary/10">
            <StepHeader n="03" title="Query" sub="Grounded, cited answers from your own graph" />
            <p className="text-[13px] leading-relaxed text-muted-foreground">
              Get accurate, contextual answers with citations to your approved business logic, not
              generic AI knowledge.
            </p>
            <div className="flex min-h-0 flex-col gap-2 rounded-lg border border-border bg-card p-2.5">
              <p className="flex items-center gap-1.5 text-[13px] font-bold text-foreground">
                <Send className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Ask Matsya
              </p>
              <div className="flex items-center gap-1.5 rounded-md border border-border px-2 py-1.5">
                <p className="min-w-0 flex-1 truncate text-[11px] text-muted-foreground">
                  How is revenue recognized for annual subscriptions?
                </p>
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary text-primary-foreground" aria-hidden="true">
                  <Send className="h-2.5 w-2.5" aria-hidden="true" />
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {["All", "Business Logic", "Policies", "Tickets", "Meetings", "Docs"].map((t, i) => (
                  <span
                    key={t}
                    className={`rounded-full px-1.5 py-px text-[10px] ${
                      i === 1 ? "bg-primary/10 font-semibold text-primary" : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="rounded-md bg-primary/5 p-2">
                <div className="mb-1 flex items-center justify-between">
                  <p className="text-[12px] font-bold text-foreground">Answer</p>
                  <span className="rounded-full bg-success/15 px-1.5 py-px text-[10px] font-semibold text-success">
                    Grounded in your data
                  </span>
                </div>
                <p className="text-[11px] leading-tight text-muted-foreground">
                  Annual subscription revenue is recognized ratably over the service period,
                  excluding one-time implementation fees.
                </p>
              </div>
              <div className="min-h-0">
                <p className="mb-1 text-[12px] font-bold text-foreground">Citations</p>
                <div className="flex flex-col gap-1">
                  {CITATIONS.map((c) => (
                    <div key={c.title} className="flex items-center gap-1.5 rounded-md border border-border px-2 py-1">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary/10 text-primary" aria-hidden="true">
                        <c.icon className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] text-muted-foreground">{c.kind}</p>
                        <p className="truncate text-[11px] font-semibold text-foreground">{c.title}</p>
                        <p className="truncate text-[10px] text-muted-foreground">{c.meta}</p>
                      </div>
                      <span className="shrink-0 rounded border border-border px-1.5 py-px text-[10px] text-muted-foreground">
                        View →
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
