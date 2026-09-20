interface PageHeaderProps {
  title: string;
  description: string;
}

// Consistent heading block reused by every /panel/[slug] page.
export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-1 border-b border-border pb-4">
      <h1 className="text-xl font-semibold tracking-tight text-foreground">{title}</h1>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
