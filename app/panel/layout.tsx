import { SideNav } from "@/components/panel/SideNav";
import { OrchestratorRail } from "@/components/panel/OrchestratorRail";

// Persistent three-region app shell: side-navbar | main content | orchestrator rail.
// This layout wraps every /panel/* route so both rails survive navigation.
export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <SideNav />
      <main className="thin-scrollbar flex-1 overflow-y-auto">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
      <OrchestratorRail />
    </div>
  );
}
