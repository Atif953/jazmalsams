import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/templates/ServiceDetailTemplate";
import { Container } from "@/components/ui/Container";
import { AmcSlaConfigurator } from "@/components/engines/AmcSlaConfigurator";
import { getServiceBySlug } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

const service = getServiceBySlug("maintenance-amc")!;

export const metadata = buildPageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.href,
});

export default function MaintenanceAmcServicePage() {
  if (!service) notFound();

  const configuratorSection = (
    <section
      id="sla-configurator"
      className="scroll-mt-16 border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-20"
    >
      <Container>
        <AmcSlaConfigurator />
      </Container>
    </section>
  );

  return (
    <ServiceDetailTemplate
      service={service}
      extraSection={configuratorSection}
    />
  );
}
