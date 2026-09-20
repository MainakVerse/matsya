import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RotatingHeadline } from "@/components/marketing/RotatingHeadline";

export function Hero() {
  return (
    <section
      className="relative flex w-full flex-col gap-8 overflow-hidden bg-background bg-center bg-no-repeat py-10 lg:h-[calc(100vh-4rem)] lg:gap-0 lg:py-4"
      style={{ backgroundImage: "url('/bg.png')", backgroundSize: "100% 100%" }}
    >
      {/* bg.png is a light asset. On dark it would sit as a bright slab against
          the navy page, so tint it back down instead of shipping a second image. */}
      <div
        className="pointer-events-none absolute inset-0 hidden bg-background/85 dark:block"
        aria-hidden="true"
      />
      <div className="container relative grid flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-2">
        {/* Left: copy */}
        <div className="flex flex-col justify-center gap-5">
          <span className="w-fit text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm">
            Semantic restructuring for enterprise AI
          </span>
          {/* Base size is capped at 2rem: RotatingHeadline reserves the width of
              its longest phrase on one line, which overflows a 320px viewport
              at text-4xl. */}
          <h1 className="text-balance font-heading text-[2rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            <span className="text-primary">Your Trusted AI</span>
            <br />
            <RotatingHeadline />
          </h1>
          <p className="max-w-xl text-balance text-lg text-muted-foreground">
            Matsya grounds enterprise AI in real business logic — so every answer is accurate,
            explainable and actionable.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" variant="accent" asChild>
              <Link href="/panel">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#how-it-works">Book a Demo</a>
            </Button>
          </div>
        </div>

        {/* Right: hero image, centered */}
        <div className="flex items-center justify-center">
          <Image
            src="/hero.png"
            alt="Matsya product preview"
            width={900}
            height={900}
            priority
            className="h-auto w-full max-w-xl object-contain"
          />
        </div>
      </div>

      {/* Trust badges — pinned to the bottom of the viewport */}
      <div className="container">
        <div className="grid grid-cols-1 items-stretch gap-y-3 rounded-2xl border border-white/40 bg-white/30 px-4 py-5 shadow-lg backdrop-blur-xl dark:border-border dark:bg-card/70 xs:grid-cols-2 sm:grid-cols-3 sm:gap-y-4 sm:px-6 lg:grid-cols-5 lg:gap-y-0">
          {[
            { label: "DPDP", desc: "India's Data Protection Compliance" },
            { label: "CERT-In", desc: "Empanelled Service Provider" },
            { label: "ISO 27001", desc: "Information Security Management" },
            { label: "NIST AI RMF", desc: "Aligned with AI Risk Management Framework" },
            { label: "GDPR", desc: "EU General Data Protection Regulation" },
          ].map((badge, i) => (
            <div
              key={badge.label}
              className={`relative flex items-center gap-2.5 py-1 sm:px-4 sm:first:pl-0 sm:last:pr-0 ${
                i % 3 === 0 ? "sm:pl-0 lg:pl-4" : ""
              }`}
            >
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-2 left-0 hidden w-px origin-center animate-line-grow bg-accent/40 ${
                    i % 3 === 0 ? "lg:block" : "sm:block"
                  }`}
                  style={{ animationDelay: `${i * 150}ms` }}
                >
                  <span
                    className="block h-full w-full animate-line-glow bg-accent"
                    style={{ animationDelay: `${i * 150 + 600}ms` }}
                  />
                </span>
              )}
              <ShieldCheck className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-xs13 font-semibold text-foreground">{badge.label}</p>
                <p className="text-2xs leading-tight text-muted-foreground">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
