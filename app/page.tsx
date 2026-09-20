import { SiteNav } from "@/components/marketing/SiteNav";
import { Hero } from "@/components/marketing/Hero";
import { ProblemSection } from "@/components/marketing/ProblemSection";
import { SemanticLayer } from "@/components/marketing/SemanticLayer";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { SemanticGraph } from "@/components/marketing/SemanticGraph";
import { Faq } from "@/components/marketing/Faq";
import { SiteFooter } from "@/components/marketing/SiteFooter";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="flex-1">
        <Hero />
        <ProblemSection />
        <SemanticLayer />
        <HowItWorks />
        <SemanticGraph />
        <Faq />
      </main>
      <SiteFooter />
    </div>
  );
}
