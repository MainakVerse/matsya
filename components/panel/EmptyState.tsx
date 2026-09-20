import type { LucideIcon } from "lucide-react";
import { Construction } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface EmptyStateProps {
  featureLabel: string;
  icon?: LucideIcon;
}

// Placeholder content area dropped into every unbuilt feature page.
export function EmptyState({ featureLabel, icon: Icon = Construction }: EmptyStateProps) {
  return (
    <Card className="flex min-h-[360px] flex-col items-center justify-center gap-3 border-dashed text-center">
      <CardContent className="flex flex-col items-center gap-3 pt-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary">
          <Icon className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-foreground">{featureLabel} — coming soon</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          This workspace is scaffolded and ready. Functionality will land here in a future pass.
        </p>
      </CardContent>
    </Card>
  );
}
