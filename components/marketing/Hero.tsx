import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RotatingHeadline } from "@/components/marketing/RotatingHeadline";

export function Hero() {
  return (
    <section
      className="flex h-[calc(100vh-4rem)] w-full flex-col overflow-hidden bg-center bg-no-repeat py-4"
      style={{ backgroundImage: "url('/bg.png')", backgroundSize: "100% 100%" }}
    >
      <div className="container grid flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-2">
        {/* Left: copy */}
        <div className="flex flex-col justify-center gap-5">
          <span className="w-fit text-sm font-semibold uppercase tracking-widest text-accent">
            Semantic restructuring for enterprise AI
          </span>
          <h1 className="text-balance font-heading text-6xl font-semibold leading-[1.08] tracking-tight xl:text-7xl">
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
        <div className="hidden items-center justify-center lg:flex">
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
        <div className="grid grid-cols-2 items-stretch rounded-2xl border border-white/40 bg-white/30 px-6 py-5 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-white/5 sm:grid-cols-3 lg:grid-cols-5">
          {[
            { label: "DPDP", desc: "India's Data Protection Compliance" },
            { label: "CERT-In", desc: "Empanelled Service Provider" },
            { label: "ISO 27001", desc: "Information Security Management" },
            { label: "NIST AI RMF", desc: "Aligned with AI Risk Management Framework" },
            { label: "GDPR", desc: "EU General Data Protection Regulation" },
          ].map((badge, i) => (
            <div
              key={badge.label}
              className={`relative flex items-center gap-2.5 px-4 py-1 first:pl-0 last:pr-0 ${
                i % 3 === 0 ? "sm:pl-0 lg:pl-4" : ""
              }`}
            >
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-2 left-0 hidden w-px origin-center animate-line-grow bg-accent/40 ${
                    i % 3 === 0 ? "sm:hidden lg:block" : "sm:block"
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
