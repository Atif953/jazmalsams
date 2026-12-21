import { NextResponse } from "next/server";
import { ndaRequestSchema } from "@/lib/validation/engines";
import { generateMutualNdaDraftPdf } from "@/lib/pdf/nda-pdf";
import {
  checkRateLimit,
  generateReferenceCode,
  getClientKey,
  rateLimitedResponse,
  readSafeJson,
} from "@/lib/server/http";

/**
 * Generates and streams a downloadable Mutual NDA DRAFT PDF binary.
 * Explicitly unsigned — requires authorized execution by both parties.
 */
export async function POST(request: Request) {
  if (!checkRateLimit(`ndapdf:${getClientKey(request)}`)) {
    return rateLimitedResponse();
  }

  const parsedJson = await readSafeJson(request);
  if (!parsedJson.ok) return parsedJson.response;

  const result = ndaRequestSchema.safeParse(parsedJson.data);
  if (!result.success) {
    return NextResponse.json(
      {
        ok: false,
        persisted: false,
        status: "validation_error",
        message: "Please complete all required NDA fields before generating the PDF.",
        fieldErrors: result.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const body = parsedJson.data as Record<string, unknown>;
  const refInput =
    typeof body.referenceCode === "string" && /^JZS-NDA-\d{4}-[A-F0-9]{6}$/.test(body.referenceCode)
      ? body.referenceCode
      : generateReferenceCode("NDA");

  const draft = generateMutualNdaDraftPdf(result.data, refInput);

  return new NextResponse(new Uint8Array(draft.buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${draft.filename}"`,
      "X-Document-Status": "DRAFT-UNSIGNED",
      "X-Document-SHA256": draft.sha256,
      "Cache-Control": "no-store",
    },
  });
}
