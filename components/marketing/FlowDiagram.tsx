import Image from "next/image";
import {
  AzureLogo,
  FabricLogo,
  AwsGlueLogo,
  DataStudioLogo,
  SnowflakeLogo,
} from "@/components/marketing/BrandLogos";
import {
  Database,
  BarChart3,
  Sparkles,
  FlaskConical,
  Building2,
  Users,
  FileText,
  GitBranch,
  ShieldCheck,
} from "lucide-react";

// Left column — existing data stack. Official vendor marks via @iconify-json/logos;
// the last row has no vendor, so it falls back to a neutral lucide database glyph.
const SOURCES = [
  { label: "Azure Data Factory", Logo: AzureLogo },
  { label: "Microsoft Fabric", Logo: FabricLogo },
  { label: "AWS Glue", Logo: AwsGlueLogo },
  { label: "Google Data Studio", Logo: DataStudioLogo },
  { label: "Snowflake", Logo: SnowflakeLogo },
  { label: "And your other data sources", Logo: Database },
];

// Right column — the enterprise, now working with meaning instead of raw data.
const OUTPUTS = [
  { label: "Analytics & BI", desc: "Better, trusted insights", icon: BarChart3 },
  { label: "AI Assistants", desc: "Business-aware answers", icon: Sparkles },
  { label: "Data Science", desc: "Context-rich models", icon: FlaskConical },
  { label: "Business Applications", desc: "Smarter automation", icon: Building2 },
  { label: "Your Teams", desc: "Shared understanding", icon: Users },
];

const FEATURES = [
  { title: "Captures business context", desc: "at the point of change", icon: FileText },
  { title: "Creates a forward-propagating semantic record", desc: "", icon: GitBranch },
  { title: "Keeps your data and identity private", desc: "", icon: ShieldCheck },
];

// Electric blue for the connectors — bright enough to glow against the light panel.
const NEON = "#2563ff";

// Measured card heights and the flex gap between rows. The wire endpoints are
// derived from these, so keep them in sync with the card padding/typography.
const LEFT_CARD_H = 46;
const RIGHT_CARD_H = 50;
const ROW_GAP = 6;

// Curved connector: fans every row into a single trunk point, mirroring the
// left/right halves of the reference diagram. The SVG is sized to the card band
// (not the whole column), so row centers map straight onto the card centers.
function Wires({ side }: { side: "left" | "right" }) {
  const count = side === "left" ? SOURCES.length : OUTPUTS.length;
  const cardH = side === "left" ? LEFT_CARD_H : RIGHT_CARD_H;
  // The band is card heights plus the flex gaps between them. Row centers must be
  // measured on that real pitch (cardH + gap) — dividing the band into equal
  // fractions ignores the gaps and lands each wire above its card's center.
  const bandH = cardH * count + ROW_GAP * (count - 1);
  const rows = Array.from(
    { length: count },
    (_, i) => (((cardH + ROW_GAP) * i + cardH / 2) / bandH) * 100
  );
  const mid = 50;

  return (
    <div className="hidden min-h-0 flex-col lg:flex">
      {/* Spacer matching the column heading, so the wires start level with the cards. */}
      <p className="mb-2 text-[11px] font-bold uppercase leading-normal tracking-wide opacity-0" aria-hidden="true">
        .
      </p>
      <div className="flex min-h-0 flex-1 flex-col">
        {/* The invisible row spacers mirror the card stack's intrinsic height, and
            the wires absolutely overlay them — so endpoints track the card centers. */}
        <div className="relative">
          <div className="pointer-events-none invisible flex flex-col gap-1.5" aria-hidden="true">
            {Array.from({ length: count }, (_, i) => (
              <div key={i} style={{ height: cardH }} />
            ))}
          </div>
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              {/* The SVG is stretched (preserveAspectRatio="none"), so a filter in
                  objectBoundingBox units would smear the halo off the path. Blurring
                  in user space keeps it centered on the stroke. */}
              <filter
                id={`glow-${side}`}
                filterUnits="userSpaceOnUse"
                x="-20"
                y="-20"
                width="140"
                height="140"
              >
                <feGaussianBlur stdDeviation="1.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {rows.map((y, i) => {
              const d =
                side === "left"
                  ? `M 0 ${y} C 45 ${y}, 55 ${mid}, 100 ${mid}`
                  : `M 0 ${mid} C 45 ${mid}, 55 ${y}, 100 ${y}`;
              return (
                <g key={i}>
                  {/* Blurred halo, then a crisp core on top — the two together read as neon. */}
                  <path
                    d={d}
                    fill="none"
                    stroke={NEON}
                    strokeOpacity={0.55}
                    strokeWidth={3}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    filter={`url(#glow-${side})`}
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke={NEON}
                    strokeWidth={1.1}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}

export function FlowDiagram() {
  return (
    <div className="relative flex w-full flex-col rounded-xl border border-border bg-secondary/20 p-3">
      {/* Below lg the three groups stack into one column. The fanned side wires
          are a three-across construction, so they are replaced by a single
          vertical trunk running the full height behind the boxes — the same
          "everything flows through Matsya" reading, rotated 90°. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-3 left-1/2 z-0 w-0.5 origin-top -translate-x-1/2 animate-line-grow rounded-full bg-[#2563ff]/45 lg:hidden"
      >
        <span className="block h-full w-full animate-line-glow rounded-full bg-[#2563ff]/70" />
      </span>

      <div className="relative z-10 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_52px_1.15fr_52px_1fr] lg:gap-0">
        {/* Left column */}
        <div className="flex min-h-0 flex-col">
          <p className="mb-2 text-center font-heading text-[11px] font-bold uppercase tracking-wide text-primary">
            Your Existing Stack
          </p>
          {/* One column at every width: the trunk line runs down the centre, so
              a two-up grid would leave it passing between the cards, not behind.
              The wider mobile gap is what makes the line visible between boxes. */}
          <div className="mx-auto flex w-full max-w-sm flex-col gap-3 lg:max-w-none lg:gap-1.5">
            {SOURCES.map((s) => (
              <div
                key={s.label}
                className="flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center" aria-hidden="true">
                  <s.Logo className="h-7 w-7 text-accent" aria-hidden="true" />
                </span>
                <p className="truncate text-[13px] font-medium leading-tight text-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Left wires */}
        <Wires side="left" />

        {/* Center Matsya card */}
        <div className="flex min-h-0 items-center justify-center">
          <div className="mx-auto flex w-full max-w-sm flex-col gap-2 rounded-2xl border-2 border-[#2563ff]/70 bg-card p-4 shadow-[0_0_28px_0_rgba(37,99,255,0.35)] lg:max-w-none">
            <div className="flex flex-col items-center gap-1 pb-2">
              <Image src="/logo.png" alt="Matsya" width={240} height={64} className="h-11 w-auto object-contain" />
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
                Semantic Layer
              </p>
            </div>
            {FEATURES.map((f) => (
              <div key={f.title} className="flex items-center gap-3 rounded-lg bg-[#eef2ff] px-3 py-2.5 dark:bg-accent/15">
                <span className="flex shrink-0 items-center justify-center text-[#2563ff] dark:text-accent" aria-hidden="true">
                  <f.icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold leading-snug text-foreground">{f.title}</p>
                  {f.desc && <p className="text-[11px] leading-tight text-muted-foreground">{f.desc}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right wires */}
        <Wires side="right" />

        {/* Right column */}
        <div className="flex min-h-0 flex-col">
          <p className="mb-2 text-center font-heading text-[11px] font-bold uppercase tracking-wide text-primary">
            Intelligent Enterprise
          </p>
          <div className="mx-auto flex w-full max-w-sm flex-col gap-3 lg:max-w-none lg:gap-1.5">
            {OUTPUTS.map((o) => (
              <div
                key={o.label}
                className="flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-accent/10 text-accent" aria-hidden="true">
                  <o.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold leading-tight text-foreground">{o.label}</p>
                  <p className="truncate text-[11px] leading-tight text-muted-foreground">{o.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
