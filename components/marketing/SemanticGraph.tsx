import {
  Search,
  Maximize2,
  Plus,
  Minus,
  Scan,
  ChevronRight,
  ChevronDown,
  Database,
  FileText,
  Building2,
  GitBranch,
  Users,
  Workflow,
  BarChart3,
  Shield,
  Target,
  Network,
  Zap,
} from "lucide-react";
import { ObjectPanel } from "@/components/marketing/ObjectPanel";

// Left rail — the object inventory, with the active row first.
const DATA_ASSETS = [
  { label: "All Objects", count: "1,428", active: true },
  { label: "Data Tables", count: "342" },
  { label: "Reports", count: "184" },
  { label: "Business Rules", count: "96" },
  { label: "Policies", count: "72" },
  { label: "Processes", count: "118" },
  { label: "Documents", count: "310" },
  { label: "Applications", count: "86" },
  { label: "People & Teams", count: "64" },
];

const FILTERS = ["Domain", "System", "Object Type", "Last Updated"];

// Canvas legend — one dot per object class.
const LEGEND = [
  { label: "Data Asset", color: "hsl(243 75% 59%)" },
  { label: "Business Rule", color: "hsl(258 65% 45%)" },
  { label: "Process", color: "hsl(152 60% 38%)" },
  { label: "Document", color: "hsl(38 92% 45%)" },
  { label: "Application", color: "hsl(199 89% 48%)" },
  { label: "Person / Team", color: "hsl(330 70% 55%)" },
];

// Header capability strip.
const CAPABILITIES = [
  { icon: FileText, title: "Meaning", desc: "Business context attached to every object" },
  { icon: Network, title: "Mapping", desc: "Connected across people, systems and data" },
  { icon: Database, title: "Lineage & Version", desc: "Track origin, changes and versions over time" },
  { icon: Zap, title: "Impact Analysis", desc: "See full downstream effect before you act" },
];

// Footer value props.
const OUTCOMES = [
  { icon: Target, title: "Trace to origin", desc: "See exactly where it came from and how it evolved." },
  { icon: GitBranch, title: "End-to-end visibility", desc: "Understand the full upstream and downstream context." },
  { icon: Shield, title: "Confident decisions", desc: "Assess impact before you act." },
  { icon: BarChart3, title: "A smarter enterprise", desc: "Compounding knowledge with every change." },
];

// Graph nodes positioned as percentages so the canvas scales without overlap.
const NODES = [
  { id: "sales", label: "Sales Data", sub: "crm.sales", ver: "v2.1", icon: Database, color: "hsl(243 75% 59%)", x: 22, y: 24 },
  { id: "policy", label: "Revenue Recognition\nPolicy", sub: "POL-2024-07", ver: "v1.4", icon: FileText, color: "hsl(38 92% 45%)", x: 62, y: 17 },
  { id: "board", label: "Q3 Board Report", sub: "board.q3.2024", ver: "v1.0", icon: FileText, color: "hsl(38 92% 45%)", x: 84, y: 38 },
  { id: "crm", label: "CRM", sub: "Salesforce", ver: "v12.0", icon: Building2, color: "hsl(199 89% 48%)", x: 10, y: 52 },
  { id: "budget", label: "Budget Forecast", sub: "finance.forecast", ver: "v2.0", icon: BarChart3, color: "hsl(243 75% 59%)", x: 80, y: 63 },
  { id: "pipeline", label: "Data Pipeline", sub: "ETL_Revenue", ver: "v3.2", icon: Workflow, color: "hsl(152 60% 38%)", x: 18, y: 76 },
  { id: "team", label: "Finance Team", sub: "8 members", icon: Users, color: "hsl(330 70% 55%)", x: 50, y: 84 },
];

// Edges reference node ids; drawn as curves behind the node layer.
const EDGES: Array<[string, string]> = [
  ["sales", "center"],
  ["policy", "center"],
  ["crm", "center"],
  ["pipeline", "center"],
  ["team", "center"],
  ["center", "board"],
  ["center", "budget"],
];

const CENTER = { x: 50, y: 50 };

function nodePoint(id: string) {
  if (id === "center") return CENTER;
  const n = NODES.find((node) => node.id === id);
  return n ? { x: n.x, y: n.y } : CENTER;
}

function GraphNode({ node }: { node: (typeof NODES)[number] }) {
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${node.x}%`, top: `${node.y}%` }}
    >
      <div className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-2 py-1.5 shadow-sm">
        <span
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded"
          style={{ backgroundColor: `color-mix(in srgb, ${node.color} 14%, transparent)`, color: node.color }}
          aria-hidden="true"
        >
          <node.icon className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="whitespace-pre-line text-[10px] font-semibold leading-tight text-foreground">
            {node.label}
          </p>
          <p className="text-[9px] leading-tight text-muted-foreground">{node.sub}</p>
          {node.ver ? (
            <span className="mt-0.5 inline-block rounded bg-secondary px-1 py-px text-[8px] leading-none text-muted-foreground">
              {node.ver}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function SemanticGraph() {
  return (
    <section
      id="semantic-graph"
      className="flex w-full flex-col bg-background py-10 lg:max-h-[98vh] lg:min-h-[98vh] lg:overflow-hidden lg:pb-4 lg:pt-3"
    >
      <div className="container flex min-h-0 flex-col gap-5 lg:h-full lg:gap-3">
        {/* Row 1 — headline, capability strip, testimonial */}
        <div className="grid shrink-0 grid-cols-1 gap-4 lg:grid-cols-[1.15fr_1.5fr_0.8fr]">
          <div className="flex flex-col gap-1.5">
            <span className="flex w-fit items-center gap-2 text-2xs font-semibold uppercase tracking-[0.2em] text-foreground/70">
              The Semantic Graph
              <span className="h-px w-8 bg-primary/40" aria-hidden="true" />
            </span>
            <h2 className="font-heading text-[1.6rem] font-bold leading-[1.1] tracking-tight text-primary sm:text-[1.75rem] xl:text-[2rem]">
              The <span className="italic text-accent">compounding</span> asset
              <br />
              for your enterprise.
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4 lg:gap-x-4">
            {CAPABILITIES.map((c) => (
              <div key={c.title} className="flex flex-col gap-1">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary" aria-hidden="true">
                  <c.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="text-[12px] font-bold leading-tight text-foreground">{c.title}</p>
                <p className="text-[10px] leading-tight text-muted-foreground">{c.desc}</p>
              </div>
            ))}
          </div>

          <figure className="flex h-fit flex-col gap-1 self-start rounded-xl border border-primary/30 bg-secondary/40 px-3 py-2.5 shadow-sm">
            <blockquote className="font-heading text-[17px] font-semibold leading-snug text-primary">
              It&rsquo;s like a map of our business brain.
            </blockquote>
            <figcaption className="text-[10px] leading-tight text-muted-foreground">
              — Head of Data &amp; Analytics
            </figcaption>
          </figure>
        </div>

        {/* Row 2 — explorer: rail, canvas, impact panel */}
        <div className="grid min-h-0 grid-cols-1 items-stretch gap-3 lg:flex-1 lg:grid-cols-[0.6fr_1.95fr_1.15fr]">
          {/* Left rail */}
          <div className="flex min-h-0 flex-col gap-2 rounded-xl border border-primary/40 bg-card p-2.5 shadow-lg shadow-primary/10 lg:overflow-hidden">
            <p className="shrink-0 text-[11px] font-bold text-foreground">Data Assets</p>
            {/* Two columns while stacked — nine rows in one narrow column would
                push the canvas far down the page. */}
            <ul className="grid min-h-0 grid-cols-2 gap-x-3 gap-y-px sm:grid-cols-3 lg:flex lg:flex-col lg:overflow-hidden">
              {DATA_ASSETS.map((a) => (
                <li
                  key={a.label}
                  className={`flex items-center justify-between rounded-md px-2 py-[5px] text-[10px] ${
                    a.active ? "bg-primary/10 font-semibold text-primary" : "text-muted-foreground"
                  }`}
                >
                  <span className="truncate">{a.label}</span>
                  <span className="shrink-0 pl-1 tabular-nums">{a.count}</span>
                </li>
              ))}
            </ul>
            <div className="mt-1 grid min-h-0 shrink-0 grid-cols-2 gap-1 border-t border-border pt-2 sm:grid-cols-4 lg:flex lg:flex-col">
              <p className="col-span-full text-[11px] font-bold text-foreground">Filters</p>
              {FILTERS.map((f) => (
                <div
                  key={f}
                  className="flex items-center justify-between rounded-md border border-border px-2 py-[5px] text-[10px] text-muted-foreground"
                >
                  <span className="truncate">{f}</span>
                  <ChevronRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>

          {/* Canvas */}
          <div className="flex min-h-0 flex-col gap-2 overflow-hidden rounded-xl border border-primary/40 bg-card p-2.5 shadow-lg shadow-primary/10">
            {/* Toolbar */}
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <div className="flex min-w-0 flex-1 basis-full items-center gap-1.5 rounded-md border border-border px-2 py-1.5 sm:basis-0">
                <Search className="h-3 w-3 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="truncate text-[10px] text-muted-foreground">
                  Search for data assets, business rules, processes, or ask a question…
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-1.5 rounded-md border border-border px-2 py-1.5 text-[10px] text-muted-foreground">
                View: <span className="font-semibold text-foreground">Lineage &amp; Impact</span>
                <ChevronDown className="h-3 w-3" aria-hidden="true" />
              </div>
              <div className="flex shrink-0 items-center gap-1 rounded-md border border-border px-2 py-1.5 text-[10px] text-muted-foreground">
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                Expand
              </div>
            </div>

            {/* Nodes are percentage-positioned but fixed-width, so below ~560px
                they would collide. The surface scrolls sideways instead, keeping
                the designed geometry and every node reachable. */}
            <div className="min-h-0 flex-1 overflow-x-auto overflow-y-hidden lg:overflow-visible">
              <div className="relative h-[420px] min-w-[560px] overflow-hidden rounded-lg bg-secondary/25 sm:h-[460px] lg:h-full lg:min-w-0">
              {/* Legend */}
              <ul className="absolute left-2 top-2 z-20 flex flex-col gap-[3px]">
                {LEGEND.map((l) => (
                  <li key={l.label} className="flex items-center gap-1.5 text-[9px] text-muted-foreground">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: l.color }}
                      aria-hidden="true"
                    />
                    {l.label}
                  </li>
                ))}
              </ul>

              {/* Edges */}
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {EDGES.map(([from, to]) => {
                  const a = nodePoint(from);
                  const b = nodePoint(to);
                  const mx = (a.x + b.x) / 2;
                  return (
                    <path
                      key={`${from}-${to}`}
                      d={`M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`}
                      fill="none"
                      stroke="hsl(243 75% 59%)"
                      strokeOpacity="0.35"
                      strokeWidth="0.4"
                      vectorEffect="non-scaling-stroke"
                    />
                  );
                })}
              </svg>

              {/* Nodes */}
              {NODES.map((n) => (
                <GraphNode key={n.id} node={n} />
              ))}

              {/* Focus node */}
              <div
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${CENTER.x}%`, top: `${CENTER.y}%` }}
              >
                <div className="flex items-center gap-2 rounded-lg border-2 border-accent bg-card px-2.5 py-2 shadow-md">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-accent/12 text-accent" aria-hidden="true">
                    <Database className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold leading-tight text-foreground">Annual Revenue</p>
                    <p className="text-[9px] leading-tight text-muted-foreground">finance.dw.revenue</p>
                    <span className="mt-0.5 inline-block rounded bg-accent/12 px-1 py-px text-[8px] leading-none font-semibold text-accent">
                      v3.2
                    </span>
                  </div>
                  <span className="shrink-0 text-[11px] leading-none text-muted-foreground" aria-hidden="true">
                    •••
                  </span>
                </div>
              </div>

              {/* Zoom controls */}
              <div className="absolute bottom-2 left-2 z-20 flex items-center gap-1">
                {[Plus, Minus, Scan].map((Icon, i) => (
                  <span
                    key={i}
                    className="flex h-5 w-5 items-center justify-center rounded border border-border bg-card text-muted-foreground"
                    aria-hidden="true"
                  >
                    <Icon className="h-3 w-3" aria-hidden="true" />
                  </span>
                ))}
              </div>

              {/* Direction key */}
              <div className="absolute bottom-2 right-2 z-20 flex items-center gap-2 text-[9px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="h-px w-4 bg-accent/60" aria-hidden="true" />
                  Upstream
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-px w-4 bg-accent/60" aria-hidden="true" />
                  Downstream
                </span>
              </div>
              </div>
            </div>
          </div>

          <ObjectPanel />
        </div>

        {/* Row 3 — outcomes */}
        <div className="grid shrink-0 grid-cols-1 gap-x-4 gap-y-3 rounded-xl border border-primary/40 bg-card px-4 py-2.5 shadow-lg shadow-primary/10 xs:grid-cols-2 lg:grid-cols-4 lg:gap-y-2">
          {OUTCOMES.map((o, i) => (
            <div
              key={o.title}
              className={`flex items-center gap-2 ${
                i > 0 ? "lg:border-l lg:border-border lg:pl-4" : ""
              }`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent" aria-hidden="true">
                <o.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[12px] font-bold leading-tight text-foreground">{o.title}</p>
                <p className="text-[10px] leading-tight text-muted-foreground">{o.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
