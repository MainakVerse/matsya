import { notFound } from "next/navigation";
import { ALL_NAV_ITEMS, findNavItem } from "@/lib/nav";
import { PageHeader } from "@/components/panel/PageHeader";
import { EmptyState } from "@/components/panel/EmptyState";

// Pre-render all 15 feature routes at build time.
export function generateStaticParams() {
  return ALL_NAV_ITEMS.map((item) => ({ slug: item.slug }));
}

export default function PanelFeaturePage({ params }: { params: { slug: string } }) {
  const item = findNavItem(params.slug);
  if (!item) notFound();

  return (
    <>
      <PageHeader title={item.label} description={item.description} />
      <EmptyState featureLabel={item.label} icon={item.icon} />
    </>
  );
}
