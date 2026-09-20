"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  AlertCircle,
  Database,
  FileText,
  Workflow,
  BarChart3,
  Boxes,
  Shield,
  Sparkles,
  Building2,
  Users,
  GitBranch,
  MessageSquare,
  History,
  type LucideIcon,
} from "lucide-react";

type Row = { icon: LucideIcon; title: string; desc: string; tint: string; tag?: string };

const TINT = {
  indigo: "hsl(243 75% 59%)",
  violet: "hsl(258 65% 45%)",
  green: "hsl(152 60% 38%)",
  amber: "hsl(38 92% 45%)",
  sky: "hsl(199 89% 48%)",
  red: "hsl(0 72% 55%)",
  pink: "hsl(330 70% 55%)",
};

// Each tab carries its own heading, action label, rows and footer note.
const TAB_DATA: Record<
  string,
  { heading: string; action: string; rows: Row[]; note?: string; noteTone?: "warning" | "muted" }
> = {
  Overview: {
    heading: "Object Summary",
    action: "Edit",
    rows: [
      { icon: Database, title: "Certified Data Asset", desc: "Finance · Data Warehouse", tint: TINT.indigo, tag: "Gold" },
      { icon: Users, title: "Owned by Finance Team", desc: "Steward: Arjun Mehta", tint: TINT.pink },
      { icon: FileText, title: "Revenue Recognition Policy", desc: "Governing business rule · v1.4", tint: TINT.amber },
      { icon: Shield, title: "Access: Restricted", desc: "Finance, Executive, Audit", tint: TINT.red },
      { icon: BarChart3, title: "Refreshed Daily 02:00 UTC", desc: "Last run succeeded · 4 min", tint: TINT.green },
    ],
    note: "Certified object. Definition reviewed by Finance on 12 Aug 2024.",
    noteTone: "muted",
  },
  Lineage: {
    heading: "Upstream Sources (5)",
    action: "View graph",
    rows: [
      { icon: Building2, title: "CRM — Salesforce", desc: "System of record · v12.0", tint: TINT.sky },
      { icon: Database, title: "Sales Data", desc: "crm.sales · v2.1", tint: TINT.indigo },
      { icon: Workflow, title: "Data Pipeline", desc: "ETL_Revenue · v3.2", tint: TINT.green },
      { icon: FileText, title: "Revenue Recognition Policy", desc: "POL-2024-07 · v1.4", tint: TINT.amber },
      { icon: Users, title: "Finance Team", desc: "Approving owner · 8 members", tint: TINT.pink },
    ],
    note: "Traced to origin across 3 systems. No broken links detected.",
    noteTone: "muted",
  },
  Impact: {
    heading: "Downstream Impact (12)",
    action: "View all",
    rows: [
      { icon: BarChart3, title: "8 Reports", desc: "Executive, Finance, Sales", tint: TINT.indigo },
      { icon: Boxes, title: "3 Data Models", desc: "Forecasting, Planning, KPI", tint: TINT.sky },
      { icon: Workflow, title: "5 Business Processes", desc: "Planning, Reporting, Compliance", tint: TINT.green },
      { icon: Shield, title: "4 Policies", desc: "Revenue Recognition, Audit", tint: TINT.red },
      { icon: Sparkles, title: "2 AI Assistants", desc: "Finance Copilot, Executive Insights", tint: TINT.violet },
    ],
    note: "If this object changes, 12 downstream items may be impacted. Review before you proceed.",
    noteTone: "warning",
  },
  Versions: {
    heading: "Version History (6)",
    action: "Compare",
    rows: [
      { icon: History, title: "v3.2 — Current", desc: "16 Sep 2024 · Arjun Mehta", tint: TINT.green, tag: "Active" },
      { icon: History, title: "v3.1", desc: "02 Sep 2024 · Deferred revenue split", tint: TINT.indigo },
      { icon: History, title: "v3.0", desc: "18 Aug 2024 · Policy v1.4 applied", tint: TINT.violet },
      { icon: History, title: "v2.4", desc: "27 Jul 2024 · Currency normalisation", tint: TINT.sky },
      { icon: History, title: "v2.3", desc: "09 Jul 2024 · Added FY mapping", tint: TINT.amber },
    ],
    note: "Every version retains its full business context and approver.",
    noteTone: "muted",
  },
  Discussions: {
    heading: "Open Threads (4)",
    action: "New thread",
    rows: [
      { icon: MessageSquare, title: "Government contract exception", desc: "Priya Nair · 3 replies", tint: TINT.violet, tag: "Open" },
      { icon: MessageSquare, title: "Q4 recognition cut-off", desc: "Finance Team · 7 replies", tint: TINT.indigo },
      { icon: GitBranch, title: "Align with Budget Forecast v2.0", desc: "Arjun Mehta · 2 replies", tint: TINT.green },
      { icon: MessageSquare, title: "Clarify implementation fees", desc: "Audit · 5 replies", tint: TINT.amber },
      { icon: MessageSquare, title: "Rename to Annual Recurring Revenue?", desc: "Executive · 1 reply", tint: TINT.pink, tag: "Resolved" },
    ],
    note: "Decisions captured here become part of the object's history.",
    noteTone: "muted",
  },
};

const PANEL_TABS = ["Overview", "Lineage", "Impact", "Versions", "Discussions"];

export function ObjectPanel() {
  const [active, setActive] = useState("Impact");
  const tab = TAB_DATA[active];

  return (
    <div className="flex min-h-0 flex-col gap-2 rounded-xl border border-primary/40 bg-card p-3 shadow-lg shadow-primary/10 lg:overflow-hidden">
      {/* Object header */}
      <div className="flex shrink-0 items-center gap-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-accent/12 text-accent" aria-hidden="true">
          <Database className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-bold leading-tight text-foreground">Annual Revenue</p>
          <p className="truncate text-[11px] leading-tight text-muted-foreground">finance.dw.revenue</p>
        </div>
        <span className="flex shrink-0 items-center gap-0.5 rounded border border-border px-1.5 py-0.5 text-[11px] text-muted-foreground">
          v3.2 <ChevronDown className="h-3 w-3" aria-hidden="true" />
        </span>
        <span className="shrink-0 rounded-full bg-success/15 px-2 py-0.5 text-[11px] font-semibold text-success">
          Active
        </span>
      </div>

      {/* Tabs */}
      {/* Five tabs do not fit a phone-width panel; scroll them rather than
          wrapping, so the underline stays on one row. */}
      <div className="thin-scrollbar flex shrink-0 gap-2.5 overflow-x-auto border-b border-border" role="tablist">
        {PANEL_TABS.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={t === active}
            onClick={() => setActive(t)}
            className={`whitespace-nowrap pb-1.5 text-[11px] transition-colors ${
              t === active
                ? "-mb-px border-b-2 border-accent font-semibold text-accent"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab heading */}
      <div className="flex shrink-0 items-center justify-between">
        <p className="text-[12px] font-bold text-foreground">{tab.heading}</p>
        <span className="text-[11px] text-accent">{tab.action}</span>
      </div>

      {/* Rows */}
      <ul className="flex min-h-0 flex-col gap-1.5 lg:overflow-hidden" role="tabpanel">
        {tab.rows.map((r) => (
          <li
            key={r.title}
            className="flex items-center gap-2 rounded-md border border-border px-2 py-1.5"
          >
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded"
              style={{ backgroundColor: `color-mix(in srgb, ${r.tint} 14%, transparent)`, color: r.tint }}
              aria-hidden="true"
            >
              <r.icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-semibold leading-tight text-foreground">{r.title}</p>
              <p className="truncate text-[11px] leading-tight text-muted-foreground">{r.desc}</p>
            </div>
            {r.tag ? (
              <span className="shrink-0 rounded-full bg-secondary px-1.5 py-px text-[10px] font-semibold text-muted-foreground">
                {r.tag}
              </span>
            ) : null}
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          </li>
        ))}
      </ul>

      {/* Footer note */}
      {tab.note ? (
        <div
          className={`mt-auto flex shrink-0 items-start gap-1.5 rounded-md px-2 py-1.5 ${
            tab.noteTone === "warning" ? "bg-warning/10" : "bg-secondary/60"
          }`}
        >
          <AlertCircle
            className={`mt-px h-3.5 w-3.5 shrink-0 ${
              tab.noteTone === "warning" ? "text-warning" : "text-muted-foreground"
            }`}
            aria-hidden="true"
          />
          <p className="text-[11px] leading-tight text-muted-foreground">{tab.note}</p>
        </div>
      ) : null}
    </div>
  );
}
