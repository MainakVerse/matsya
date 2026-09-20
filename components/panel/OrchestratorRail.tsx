"use client";

import { useEffect, useState } from "react";
import { Bot, PanelRightClose, PanelRightOpen, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

// Placeholder message shape — replace with real transcript data later.
const MOCK_MESSAGES = [
  { id: "1", role: "assistant" as const, text: "Ask me about any object, rule, or citation in your semantic graph." },
  { id: "2", role: "user" as const, text: "What changed in the refund-eligibility rule last week?" },
  {
    id: "3",
    role: "assistant" as const,
    text: "CR-4821 tightened the refund window from 30 to 14 days, cited from the Feb 12 change ticket.",
  },
];

// Persistent right rail — present on every /panel/* route via app/panel/layout.tsx.
export function OrchestratorRail() {
  const [collapsed, setCollapsed] = useState(false);

  // Same reasoning as SideNav: a 320px rail plus the nav rail leaves no usable
  // content column on a phone, so it starts collapsed below lg.
  useEffect(() => {
    if (window.matchMedia("(max-width: 1023px)").matches) setCollapsed(true);
  }, []);

  if (collapsed) {
    return (
      <div className="flex h-screen w-12 shrink-0 flex-col items-center border-l border-border bg-card py-2">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Open AI Orchestrator"
          className="flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <PanelRightOpen className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <aside
      className="flex h-screen w-[min(20rem,80vw)] shrink-0 flex-col border-l border-border bg-card lg:w-80"
      aria-label="AI Orchestrator"
    >
      <div className="flex h-11 shrink-0 items-center justify-between border-b border-border px-3">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-accent" aria-hidden="true" />
          <span className="text-xs13 font-semibold">AI Orchestrator</span>
        </div>
        <button
          type="button"
          onClick={() => setCollapsed(true)}
          aria-label="Collapse AI Orchestrator"
          className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <PanelRightClose className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Message list placeholder — only element in the shell allowed to scroll. */}
      <div className="thin-scrollbar flex-1 space-y-3 overflow-y-auto px-3 py-3">
        {MOCK_MESSAGES.map((m) => (
          <div
            key={m.id}
            className={cn(
              "max-w-[90%] rounded-lg px-3 py-2 text-sm leading-snug",
              m.role === "assistant"
                ? "bg-secondary text-secondary-foreground"
                : "ml-auto bg-accent text-accent-foreground"
            )}
          >
            {m.text}
          </div>
        ))}
      </div>

      <form
        className="flex shrink-0 items-center gap-2 border-t border-border p-3"
        onSubmit={(e) => e.preventDefault()}
      >
        <label htmlFor="orchestrator-input" className="sr-only">
          Ask the AI Orchestrator
        </label>
        <input
          id="orchestrator-input"
          type="text"
          placeholder="Ask about your semantic graph…"
          className="h-11 flex-1 rounded-md border border-input bg-background px-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <Button type="submit" size="icon" variant="accent" aria-label="Send message">
          <Send className="h-4 w-4" aria-hidden="true" />
        </Button>
      </form>
    </aside>
  );
}
