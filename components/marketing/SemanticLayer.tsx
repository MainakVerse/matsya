import { ShieldCheck, CheckCircle2, Lightbulb, BarChart3, Lock, Rocket, Layers } from "lucide-react";
import { FlowDiagram } from "@/components/marketing/FlowDiagram";

const PROTECTIONS = [
  "No raw data leaves your environment",
  "Identity and sensitive fields stay protected",
  "Enterprise-grade security and compliance",
];

const OUTCOMES = [
  { icon: Lightbulb, label: "AI that understands your business logic" },
  { icon: BarChart3, label: "Consistent, explainable insights" },
  { icon: Lock, label: "Your business identity stays protected" },
  { icon: Rocket, label: "Faster innovation with trusted context" },
  { icon: Layers, label: "Works with your existing stack" },
];

export function SemanticLayer() {
  // The viewport lock is a desktop composition. On narrow screens the same
  // content needs more vertical room than a screen, so it flows instead.
  return (
    <section className="flex w-full flex-col bg-background py-10 lg:h-screen lg:overflow-hidden lg:py-4">
      <div className="container flex flex-col gap-6 lg:h-full lg:justify-center lg:gap-4">
        {/* Row 1 — headline left, protection card right */}
        <div className="grid shrink-0 grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col gap-2">
            <span className="flex w-fit items-center gap-2 text-2xs font-semibold uppercase tracking-[0.2em] text-accent">
              The Insight <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
            </span>
            <h2 className="font-heading text-[1.6rem] font-bold leading-[1.12] tracking-tight text-primary sm:text-[2rem] xl:text-[2.5rem]">
              Meaning can&rsquo;t be recovered 
             
              <br />
              So we preserve it <span className="italic text-accent">upstream.</span>
            </h2>
          </div>

          {/* Protection card: copy left, checklist right */}
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-border bg-secondary/30 p-4 sm:grid-cols-[1.15fr_1fr]">
            <div className="flex gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1.5">
                <p className="font-heading text-lg font-bold leading-snug text-primary">
                  Your data. Your identity. Always protected.
                </p>
                <p className="text-[13px] leading-relaxed text-muted-foreground">
                  Matsya makes your business intelligent without exposing your business identity.
                  We capture and model meaning, not your sensitive data.
                </p>
              </div>
            </div>
            <ul className="flex flex-col justify-center gap-3">
              {PROTECTIONS.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[13px] leading-tight text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Row 2 — flow diagram (3 cols) + outcome column */}
        <div className="grid min-h-0 grid-cols-1 items-stretch gap-6 lg:grid-cols-[1fr_260px]">
          <div className="min-h-0">
            <FlowDiagram />
          </div>


          <div className="flex flex-col justify-center gap-3 rounded-xl bg-[#3b1c84] p-5 text-white">
            <span className="flex w-fit items-center gap-2 text-2xs font-semibold uppercase tracking-[0.2em] text-white/70">
              The Outcome <span className="h-px w-6 bg-white/40" aria-hidden="true" />
            </span>
            <p className="font-heading text-2xl font-bold leading-[1.15] tracking-tight text-white">
              Your business
              <br />
              becomes <span className="italic text-[#c4b5fd]">intelligent.</span>
            </p>
            <ul className="flex flex-col gap-3 pt-1">
              {OUTCOMES.map((o) => (
                <li key={o.label} className="flex items-start gap-2.5 text-[13px] leading-snug text-white/85">
                  <o.icon className="mt-px h-4 w-4 shrink-0 text-[#c4b5fd]" aria-hidden="true" />
                  {o.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
