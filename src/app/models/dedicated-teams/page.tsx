import { notFound } from "next/navigation";
import { ModelDetailTemplate } from "@/components/templates/ModelDetailTemplate";
import { getModelBySlug } from "@/data/models";
import { buildPageMetadata } from "@/lib/seo";

const model = getModelBySlug("dedicated-teams")!;

export const metadata = buildPageMetadata({
  title: model.metaTitle,
  description: model.metaDescription,
  path: model.href,
});

export default function DedicatedTeamsModelPage() {
  if (!model) notFound();
  return <ModelDetailTemplate model={model} />;
}
