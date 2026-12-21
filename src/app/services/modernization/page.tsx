import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/templates/ServiceDetailTemplate";
import { getServiceBySlug } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

const service = getServiceBySlug("modernization")!;

export const metadata = buildPageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.href,
});

export default function ModernizationServicePage() {
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
