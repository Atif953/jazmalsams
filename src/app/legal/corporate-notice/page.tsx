import { LegalDocumentTemplate } from "@/components/templates/LegalDocumentTemplate";
import { LEGAL_DOCUMENTS } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";

const doc = LEGAL_DOCUMENTS["corporate-notice"];

export const metadata = buildPageMetadata({
  title: doc.title,
  description: doc.mandateSummary,
  path: `/legal/${doc.slug}`,
});

export default function CorporateNoticeLegalPage() {
  return <LegalDocumentTemplate {...doc} />;
}
