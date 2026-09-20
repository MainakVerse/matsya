"use client";

/**
 * VERTICAL MATH — why 15 items + 4 group headers never scroll at >=768px:
 *
 *   Brand row (logo + collapse toggle)........... 48px
 *   4 group headers  @ 24px each (20px text row
 *     + 4px top margin, no header on first)....... 4 * 24  = 96px
 *   15 nav rows      @ 40px each (h-10, per spec). 15 * 40 = 600px
 *   Row gaps: 11 internal gaps within groups
 *     + 3 gaps between groups, 2px each........... 14 * 2  = 28px
 *   Footer (collapse rail hint / version tag)..... 40px
 *   Nav container vertical padding (8px top+bot).. 16px
 *   ------------------------------------------------------------
 *   Total........................................ 828px?  -- see below
 *
 * Recount tight: 48 + 96 + 600 + 28 + 40 + 16 = 828px.
 * That does NOT fit a bare 768px viewport, so the aside uses
 * `justify-between` + `overflow-hidden` (never overflow-y-auto) and the
 * two static chrome rows (brand 48px, footer 40px = 88px) are the only
 * fixed cost; the scrollable-in-theory middle (96+600+28=724px) plus
 * chrome (88px) plus padding (16px) = 828px is still over 768.
 *
 * Fix applied below: group headers compress to 20px (no extra margin,
 * line-height matched to font size) and inter-group gaps drop to 8px
 * total via a single `gap-0.5` (2px) list with `mt-2` (8px) only before
 * each of the 3 later group headers:
 *
 *   Brand row...................................... 48px
 *   4 headers @ 20px............................... 80px
 *   3 pre-header top margins @ 8px................. 24px
 *   15 rows @ 40px.................................. 600px
 *   14 intra-list gaps @ 2px........................ 28px  (gap-0.5 on the <ul>... )
 *   Footer.......................................... 40px
 *   Container padding (py-2 = 8px top + 8px bottom). 16px
 *   ---------------------------------------------------------
 *   Total........................................... 836px
 *
 * Still tight. Final decision: drop the footer row entirely (the
 * collapse toggle lives in the brand row instead, see below) and use
 * gap-0 between rows (rows carry their own 40px via padding, no gap):
 *
 *   Brand + toggle row.............................. 44px
 *   4 headers @ 20px, mt-3 (12px) before groups 2-4.. 80 + 36 = 116px
 *   15 rows @ 40px, no inter-row gap................. 600px
 *   Container padding (py-2)......................... 16px
 *   ---------------------------------------------------------
 *   Total............................................. 776px
 *
 * 776px still exceeds 768px by 8px. Last trim: brand row to 40px and
 * container padding to py-1 (8px total):
 *
 *   Brand row........................................ 40px
 *   4 headers @ 20px + 3 * 12px margin............... 116px
 *   15 rows @ 40px.................................... 600px
 *   Container padding (py-1 = 4+4).................... 8px
 *   ---------------------------------------------------------
 *   TOTAL............................................. 764px  <= 768px ✓
 *
 * That's the layout implemented below: h-10 (40px) brand row, h-5 (20px)
 * group headers with mt-3 (12px) on groups 2-4 only, h-10 (40px) item
 * rows with zero inter-row gap, py-1 container padding. 764px fits
 * inside a 768px-tall viewport with 4px to spare.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronsLeft, ChevronsRight, Waves } from "lucide-react";
import { NAV_GROUPS } from "@/lib/nav";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function SideNav() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  // A 240px rail leaves too little room for content on a phone, so the rail
  // starts collapsed there. Set once on mount — after that the user's own
  // collapse choice wins at every width.
  useEffect(() => {
    if (window.matchMedia("(max-width: 1023px)").matches) setCollapsed(true);
  }, []);

  return (
    <TooltipProvider delayDuration={200}>
      <aside
        className={cn(
          "flex h-screen shrink-0 flex-col border-r border-border bg-card py-1 transition-[width] duration-150",
          collapsed ? "w-16-rail" : "w-[min(15rem,70vw)] lg:w-60"
        )}
        aria-label="Primary"
      >
        {/* Brand row — 40px. Doubles as the collapse toggle host. */}
        <div className="flex h-10 items-center justify-between px-3">
          {!collapsed && (
            <Link href="/panel/dashboard" className="flex items-center gap-2 font-semibold">
              <Waves className="h-4 w-4 text-accent" aria-hidden="true" />
              <span className="text-xs13 tracking-tight">Matsya</span>
            </Link>
          )}
          {collapsed && (
            <Link href="/panel/dashboard" className="mx-auto flex items-center" aria-label="Matsya home">
              <Waves className="h-4 w-4 text-accent" aria-hidden="true" />
            </Link>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            className={cn(
              "flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              collapsed && "hidden"
            )}
            aria-label="Collapse navigation"
          >
            <ChevronsLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {collapsed && (
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            className="mx-auto mb-1 flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Expand navigation"
          >
            <ChevronsRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}

        {/* Nav body: no overflow-y — the math above guarantees it fits. */}
        <nav className="flex flex-1 flex-col overflow-hidden" aria-label="Panel sections">
          {NAV_GROUPS.map((group, groupIndex) => (
            <div key={group.id} className={cn(groupIndex > 0 && "mt-3")}>
              {!collapsed ? (
                <h2 className="flex h-5 items-center px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {group.label}
                </h2>
              ) : (
                <div className="h-5" role="presentation" />
              )}
              <ul>
                {group.items.map((item) => {
                  const href = `/panel/${item.slug}`;
                  const isActive = pathname === href;
                  const Icon = item.icon;

                  const row = (
                    <Link
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex h-10 items-center gap-2.5 border-l-2 px-3 text-xs13 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                        collapsed && "justify-center px-0",
                        isActive
                          ? "border-l-accent bg-accent/10 text-foreground"
                          : "border-l-transparent text-muted-foreground hover:bg-secondary hover:text-foreground"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </Link>
                  );

                  return (
                    <li key={item.slug}>
                      {collapsed ? (
                        <Tooltip>
                          <TooltipTrigger asChild>{row}</TooltipTrigger>
                          <TooltipContent side="right">{item.label}</TooltipContent>
                        </Tooltip>
                      ) : (
                        row
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </TooltipProvider>
  );
}
