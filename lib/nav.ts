import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Zap,
  ListChecks,
  FileSearch,
  ShieldCheck,
  AlertTriangle,
  TrendingUp,
  Share2,
  Database,
  Route,
  ScrollText,
  Clock,
  Bot,
  Plug,
  Mic,
} from "lucide-react";

export interface NavItem {
  slug: string;
  label: string;
  icon: LucideIcon;
  /** One-line description used on the item's own placeholder page. */
  description: string;
}

export interface NavGroup {
  id: string;
  label: string;
  items: NavItem[];
}

// Single source of truth for the side-navbar AND the /panel/[slug] router.
// 4 groups, 15 items total — see SideNav.tsx for the row-height math this feeds.
export const NAV_GROUPS: NavGroup[] = [
  {
    id: "workbench",
    label: "Workbench",
    items: [
      {
        slug: "dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
        description: "Overview of semantic health across connected systems.",
      },
      {
        slug: "trigger-strip",
        label: "Trigger Strip",
        icon: Zap,
        description: "Live feed of events that fire logic-extraction jobs.",
      },
      {
        slug: "validation-queue",
        label: "Validation Queue",
        icon: ListChecks,
        description: "Human-in-the-loop review of extracted business rules.",
      },
      {
        slug: "cr-logic-extraction",
        label: "CR → Logic Extraction",
        icon: FileSearch,
        description: "Turn change requests into structured, citable logic.",
      },
      {
        slug: "citation-enforcement",
        label: "Citation Enforcement",
        icon: ShieldCheck,
        description: "Ensure every generated answer traces to a source.",
      },
      {
        slug: "anomaly-gate",
        label: "Anomaly Gate",
        icon: AlertTriangle,
        description: "Catch drift between stated rules and observed behavior.",
      },
      {
        slug: "match-rate-roi",
        label: "Match-Rate / ROI",
        icon: TrendingUp,
        description: "Quantify semantic coverage and time saved.",
      },
    ],
  },
  {
    id: "graph-impact",
    label: "Graph & Impact",
    items: [
      {
        slug: "semantic-graph",
        label: "Semantic Graph",
        icon: Share2,
        description: "Explore how business concepts connect across systems.",
      },
      {
        slug: "object-record",
        label: "Object Record",
        icon: Database,
        description: "Canonical record for a single business object.",
      },
      {
        slug: "impact-trace-explorer",
        label: "Impact-Trace Explorer",
        icon: Route,
        description: "Trace downstream impact of a proposed change.",
      },
      {
        slug: "schema-query-logs",
        label: "Schema & Query Logs",
        icon: ScrollText,
        description: "Audit trail of schema reads and query activity.",
      },
      {
        slug: "staleness-monitor",
        label: "Staleness Monitor",
        icon: Clock,
        description: "Flag logic and citations that may be out of date.",
      },
    ],
  },
  {
    id: "assistant",
    label: "Assistant",
    items: [
      {
        slug: "ai-orchestrator",
        label: "AI Orchestrator",
        icon: Bot,
        description: "Configure the assistant that sits on top of your logic.",
      },
    ],
  },
  {
    id: "connections",
    label: "Connections",
    items: [
      {
        slug: "itsm-connector",
        label: "ITSM Connector",
        icon: Plug,
        description: "Sync change requests and tickets from your ITSM tool.",
      },
      {
        slug: "meeting-ingestion",
        label: "Meeting Ingestion",
        icon: Mic,
        description: "Pull decisions and rules mentioned in meetings.",
      },
    ],
  },
];

export const ALL_NAV_ITEMS: NavItem[] = NAV_GROUPS.flatMap((g) => g.items);

export function findNavItem(slug: string): NavItem | undefined {
  return ALL_NAV_ITEMS.find((item) => item.slug === slug);
}
