import { notFound } from "next/navigation";
import { ModelDetailTemplate } from "@/components/templates/ModelDetailTemplate";
import { getModelBySlug } from "@/data/models";
import { buildPageMetadata } from "@/lib/seo";

const model = getModelBySlug("fixed-price")!;

export const metadata = buildPageMetadata({
  title: model.metaTitle,
  description: model.metaDescription,
  path: model.href,
});

export default function FixedPriceModelPage() {
  if (!model) notFound();
  return <ModelDetailTemplate model={model} />;
}
