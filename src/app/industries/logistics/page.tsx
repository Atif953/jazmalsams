import { notFound } from "next/navigation";
import { IndustryDetailTemplate } from "@/components/templates/IndustryDetailTemplate";
import { getIndustryBySlug } from "@/data/industries";
import { buildPageMetadata } from "@/lib/seo";

const industry = getIndustryBySlug("logistics")!;

export const metadata = buildPageMetadata({
  title: industry.metaTitle,
  description: industry.metaDescription,
  path: industry.href,
});

export default function LogisticsIndustryPage() {
  if (!industry) notFound();
  return <IndustryDetailTemplate industry={industry} />;
}
