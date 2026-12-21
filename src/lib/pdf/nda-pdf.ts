import crypto from "node:crypto";
import { SITE_META } from "@/config/site";
import type { NdaRequestInput } from "@/lib/validation/engines";

/**
 * Escapes characters required by PDF literal strings (...) and strips non-ASCII
 * so standard Type 1 Helvetica metrics remain deterministic.
 */
function pdfEscape(input: string): string {
  const ascii = input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[^\x20-\x7E]/g, " ");
  return ascii
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [""];
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      if (word.length > maxChars) {
        let rest = word;
        while (rest.length > maxChars) {
          lines.push(rest.slice(0, maxChars));
          rest = rest.slice(maxChars);
        }
        current = rest;
      } else {
        current = word;
      }
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface TextOp {
  x: number;
  y: number;
  size: number;
  font: "F1" | "F2";
  text: string;
  rgb?: [number, number, number];
}

interface RuleOp {
  x: number;
  y: number;
  w: number;
  h: number;
  fillRgb?: [number, number, number];
}

interface PageBuilder {
  texts: TextOp[];
  rules: RuleOp[];
}

function createPage(): PageBuilder {
  return { texts: [], rules: [] };
}

function buildStream(page: PageBuilder): string {
  const out: string[] = [];
  for (const r of page.rules) {
    const [cr, cg, cb] = r.fillRgb ?? [0.89, 0.89, 0.91];
    out.push(`${cr.toFixed(2)} ${cg.toFixed(2)} ${cb.toFixed(2)} rg`);
    out.push(`${r.x} ${r.y} ${r.w} ${r.h} re f`);
  }
  for (const t of page.texts) {
    const [cr, cg, cb] = t.rgb ?? [0.04, 0.04, 0.05];
    out.push("BT");
    out.push(`/${t.font} ${t.size} Tf`);
    out.push(`${cr.toFixed(2)} ${cg.toFixed(2)} ${cb.toFixed(2)} rg`);
    out.push(`1 0 0 1 ${t.x} ${t.y} Tm`);
    out.push(`(${pdfEscape(t.text)}) Tj`);
    out.push("ET");
  }
  return out.join("\n");
}

function assemblePdf(pages: PageBuilder[]): Buffer {
  // Object map:
  // 1 = Catalog, 2 = Pages, 3 = Font F1 (Helvetica), 4 = Font F2 (Helvetica-Bold)
  // Then for each page i: (5 + 2*i) = Page, (6 + 2*i) = Content Stream
  const objects: string[] = [];
  const pageIds: number[] = [];

  for (let i = 0; i < pages.length; i += 1) {
    pageIds.push(5 + i * 2);
  }

  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pages.length} >>\nendobj\n`
  );
  objects.push(
    "3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n"
  );
  objects.push(
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n"
  );

  for (let i = 0; i < pages.length; i += 1) {
    const pageId = 5 + i * 2;
    const contentId = pageId + 1;
    const stream = buildStream(pages[i]);
    objects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentId} 0 obj\n<< /Length ${Buffer.byteLength(stream, "utf8")} >>\nstream\n${stream}\nendstream\nendobj\n`
    );
  }

  const header = "%PDF-1.4\n";
  const parts: string[] = [header];
  const offsets: number[] = [0]; // object 0
  let cursor = Buffer.byteLength(header, "utf8");

  for (const obj of objects) {
    offsets.push(cursor);
    parts.push(obj);
    cursor += Buffer.byteLength(obj, "utf8");
  }

  const xrefOffset = cursor;
  parts.push(`xref\n0 ${objects.length + 1}\n`);
  parts.push("0000000000 65535 f \n");
  for (let i = 1; i <= objects.length; i += 1) {
    parts.push(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
  }

  parts.push(
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
  );

  return Buffer.from(parts.join(""), "utf8");
}

export interface GeneratedNdaDraft {
  buffer: Buffer;
  filename: string;
  sha256: string;
}

/**
 * Generates a valid, downloadable Mutual Non-Disclosure Agreement DRAFT PDF.
 * Explicitly marked as DRAFT pending authorized signatures from both parties.
 */
export function generateMutualNdaDraftPdf(
  input: NdaRequestInput,
  referenceCode: string
): GeneratedNdaDraft {
  const pageWidth = 595;
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;
  const pages: PageBuilder[] = [];

  let page = createPage();
  let y = 780;

  const drawHeaderBar = (p: PageBuilder, isFirst: boolean) => {
    p.rules.push({ x: 0, y: 804, w: pageWidth, h: 38, fillRgb: [0.04, 0.04, 0.05] });
    p.texts.push({
      x: margin,
      y: 819,
      size: 11,
      font: "F2",
      text: "JAZMALSAMS (JZS)  |  GRADORRA PRIVATE LIMITED",
      rgb: [1, 1, 1],
    });
    p.texts.push({
      x: pageWidth - margin - 140,
      y: 820,
      size: 8,
      font: "F2",
      text: isFirst ? "DRAFT — UNSIGNED COPY" : `REF: ${referenceCode}`,
      rgb: [0.06, 0.73, 0.51],
    });
  };

  const drawFooter = (p: PageBuilder, pageNumber: number) => {
    p.rules.push({ x: margin, y: 46, w: contentWidth, h: 1, fillRgb: [0.89, 0.89, 0.91] });
    p.texts.push({
      x: margin,
      y: 32,
      size: 7.5,
      font: "F1",
      text: `DRAFT ONLY - NOT LEGALLY EXECUTED UNTIL SIGNED BY BOTH AUTHORIZED PARTIES | REF ${referenceCode}`,
      rgb: [0.4, 0.4, 0.45],
    });
    p.texts.push({
      x: pageWidth - margin - 45,
      y: 32,
      size: 7.5,
      font: "F1",
      text: `Page ${pageNumber}`,
      rgb: [0.4, 0.4, 0.45],
    });
  };

  const ensureSpace = (needed: number) => {
    if (y - needed < 68) {
      drawFooter(page, pages.length + 1);
      pages.push(page);
      page = createPage();
      drawHeaderBar(page, false);
      y = 776;
    }
  };

  const writeHeading = (text: string) => {
    ensureSpace(32);
    y -= 6;
    page.texts.push({
      x: margin,
      y,
      size: 10.5,
      font: "F2",
      text,
      rgb: [0.11, 0.31, 0.85],
    });
    y -= 5;
    page.rules.push({ x: margin, y, w: contentWidth, h: 0.75, fillRgb: [0.89, 0.89, 0.91] });
    y -= 14;
  };

  const writeParagraph = (text: string, size = 9.2, maxChars = 94, font: "F1" | "F2" = "F1") => {
    const lines = wrapText(text, maxChars);
    for (const line of lines) {
      ensureSpace(14);
      page.texts.push({ x: margin, y, size, font, text: line, rgb: [0.12, 0.12, 0.14] });
      y -= size + 4.2;
    }
    y -= 5;
  };

  // Page 1 Header
  drawHeaderBar(page, true);

  // Notice Banner
  page.rules.push({ x: margin, y: 748, w: contentWidth, h: 38, fillRgb: [0.98, 0.98, 0.98] });
  page.rules.push({ x: margin, y: 748, w: 3, h: 38, fillRgb: [0.11, 0.31, 0.85] });
  page.texts.push({
    x: margin + 12,
    y: 771,
    size: 8.5,
    font: "F2",
    text: "STATUS: DRAFT PREPARED - PENDING AUTHORIZED SIGNATURES",
    rgb: [0.11, 0.31, 0.85],
  });
  page.texts.push({
    x: margin + 12,
    y: 757,
    size: 8,
    font: "F1",
    text: "This generated PDF is an unsigned draft for review. It becomes binding only after execution by both parties.",
    rgb: [0.32, 0.32, 0.36],
  });

  y = 724;
  page.texts.push({
    x: margin,
    y,
    size: 16,
    font: "F2",
    text: "MUTUAL NON-DISCLOSURE AGREEMENT",
    rgb: [0.04, 0.04, 0.05],
  });
  y -= 16;
  page.texts.push({
    x: margin,
    y,
    size: 9,
    font: "F1",
    text: `Reference: ${referenceCode}   |   Effective Date: ${input.effectiveDate}   |   Term: ${input.termMonths} Months`,
    rgb: [0.35, 0.35, 0.4],
  });
  y -= 24;

  writeHeading("1. PARTIES");
  writeParagraph(
    `PARTY A (Service Provider / Custodian): ${SITE_META.parentEntity}, operating through its enterprise software services division ${SITE_META.brand} (${SITE_META.shortMark}), with registered corporate headquarters at ${SITE_META.address}.`,
    9.2
  );
  writeParagraph(
    `PARTY B (Client / Counterparty): ${input.companyName}, organized under the laws of ${input.companyJurisdiction}, having its business address at ${input.companyAddress}. Authorized Representative: ${input.representativeName}, ${input.representativeTitle} (${input.representativeEmail}).`,
    9.2
  );

  writeHeading("2. PURPOSE & CONFIDENTIAL PROJECT SCOPE");
  writeParagraph(`Project Reference: ${input.projectTitle}`, 9.2, 92, "F2");
  writeParagraph(input.projectScope, 9.2);

  writeHeading("3. DEFINITION OF CONFIDENTIAL INFORMATION");
  writeParagraph(
    "Confidential Information includes any non-public technical specifications, source code, architecture blueprints, system diagrams, credentials, security findings, commercial proposals, pricing models, customer lists, and strategic roadmaps disclosed orally, electronically, or in writing by either party in connection with the Purpose."
  );

  writeHeading("4. MUTUAL OBLIGATIONS & SECURITY");
  writeParagraph(
    "Each Receiving Party agrees to: (a) hold the Disclosing Party's Confidential Information in strict confidence using at least reasonable technical and organizational safeguards; (b) limit access solely to authorized personnel, engineers, or legal advisors bound by equivalent confidentiality obligations; and (c) use such information strictly to evaluate or perform the Purpose."
  );
  writeParagraph(
    "Party A maintains internal firewalls isolating client engagement materials from unrelated client workspaces and internal R&D operations. Information shall not be shared with third-party data brokers."
  );

  writeHeading("5. EXCLUSIONS");
  writeParagraph(
    "Confidentiality obligations do not apply to information that is: (a) already publicly available without breach of this Agreement; (b) lawfully known prior to disclosure; (c) independently developed without reference to the Disclosing Party's information; or (d) required to be disclosed by applicable law or court order with prompt written notice where permitted."
  );

  writeHeading("6. INTELLECTUAL PROPERTY OWNERSHIP");
  writeParagraph(
    "No license or IP transfer is implied by disclosure. For subsequent software engineering engagements executed under a Master Services Agreement (MSA) and Statement of Work (SOW), clients retain 100% intellectual property ownership of custom source code upon completion of agreed milestones, excluding pre-existing open-source components governed by their respective licenses."
  );

  writeHeading("7. TERM, RETURN OF MATERIALS & GOVERNING LAW");
  writeParagraph(
    `This Agreement remains in effect for ${input.termMonths} months from the Effective Date unless superseded by an executed MSA. Upon written request, Confidential Information shall be promptly returned or destroyed except copies retained for legal compliance. This Agreement is governed by the laws of India under the exclusive jurisdiction of the courts of ${SITE_META.jurisdiction}.`
  );

  writeHeading("8. SIGNATURE BLOCKS (PENDING AUTHORIZED EXECUTION)");
  ensureSpace(125);

  const boxWidth = (contentWidth - 20) / 2;
  const boxHeight = 104;
  const boxY = y - boxHeight;

  // Left signature box: Gradorra Private Limited
  page.rules.push({ x: margin, y: boxY, w: boxWidth, h: boxHeight, fillRgb: [0.98, 0.98, 0.98] });
  page.rules.push({ x: margin, y: boxY + boxHeight - 2, w: boxWidth, h: 2, fillRgb: [0.04, 0.04, 0.05] });
  page.texts.push({ x: margin + 10, y: boxY + 86, size: 8, font: "F2", text: "FOR GRADORRA PRIVATE LIMITED (JZS)" });
  page.texts.push({ x: margin + 10, y: boxY + 62, size: 8.5, font: "F1", text: "Signature: ___________________________", rgb: [0.4, 0.4, 0.45] });
  page.texts.push({ x: margin + 10, y: boxY + 44, size: 8, font: "F1", text: `Authorized Signatory: ${SITE_META.founder}` });
  page.texts.push({ x: margin + 10, y: boxY + 30, size: 8, font: "F1", text: `Title: ${SITE_META.founderTitle}` });
  page.texts.push({ x: margin + 10, y: boxY + 14, size: 7.5, font: "F2", text: "STATUS: PENDING AUTHORIZED SIGNATURE", rgb: [0.7, 0.35, 0.05] });

  // Right signature box: Client
  const rightX = margin + boxWidth + 20;
  page.rules.push({ x: rightX, y: boxY, w: boxWidth, h: boxHeight, fillRgb: [0.98, 0.98, 0.98] });
  page.rules.push({ x: rightX, y: boxY + boxHeight - 2, w: boxWidth, h: 2, fillRgb: [0.11, 0.31, 0.85] });
  page.texts.push({ x: rightX + 10, y: boxY + 86, size: 8, font: "F2", text: `FOR ${input.companyName.toUpperCase().slice(0, 32)}` });
  page.texts.push({ x: rightX + 10, y: boxY + 62, size: 8.5, font: "F1", text: "Signature: ___________________________", rgb: [0.4, 0.4, 0.45] });
  page.texts.push({ x: rightX + 10, y: boxY + 44, size: 8, font: "F1", text: `Name: ${input.representativeName.slice(0, 32)}` });
  page.texts.push({ x: rightX + 10, y: boxY + 30, size: 8, font: "F1", text: `Title: ${input.representativeTitle.slice(0, 32)}` });
  page.texts.push({ x: rightX + 10, y: boxY + 14, size: 7.5, font: "F2", text: "STATUS: PENDING AUTHORIZED SIGNATURE", rgb: [0.7, 0.35, 0.05] });

  drawFooter(page, pages.length + 1);
  pages.push(page);

  const buffer = assemblePdf(pages);
  const sha256 = crypto.createHash("sha256").update(buffer).digest("hex");
  const filename = `${referenceCode}-Mutual-NDA-DRAFT.pdf`;

  return { buffer, filename, sha256 };
}
