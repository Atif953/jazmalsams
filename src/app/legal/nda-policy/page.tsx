import { LegalDocumentTemplate } from "@/components/templates/LegalDocumentTemplate";
import { LEGAL_DOCUMENTS } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";

const doc = LEGAL_DOCUMENTS["nda-policy"];

export const metadata = buildPageMetadata({
  title: doc.title,
  description: doc.mandateSummary,
  path: `/legal/${doc.slug}`,
});

export default function NdaPolicyLegalPage() {
  return <LegalDocumentTemplate {...doc} />;
}
