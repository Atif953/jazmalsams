import { NextResponse } from "next/server";
import { discoveryBookingSchema } from "@/lib/validation/engines";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { getIntegrationStatus } from "@/lib/server/env";
import {
  checkRateLimit,
  generateReferenceCode,
  getClientKey,
  rateLimitedResponse,
  readSafeJson,
} from "@/lib/server/http";

export async function POST(request: Request) {
  if (!checkRateLimit(`bookings:${getClientKey(request)}`)) {
    return rateLimitedResponse();
  }

  const parsedJson = await readSafeJson(request);
  if (!parsedJson.ok) return parsedJson.response;

  const result = discoveryBookingSchema.safeParse(parsedJson.data);
  if (!result.success) {
    return NextResponse.json(
      {
        ok: false,
        persisted: false,
        status: "validation_error",
        message: "Please complete all required discovery scheduling fields.",
        fieldErrors: result.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = result.data;
  const referenceCode = generateReferenceCode("CAL");
  const integrations = getIntegrationStatus();
  const supabase = getSupabaseServerClient();

  const payload = {
    referenceCode,
    bookingStatus: "pending_calendar_confirmation",
    calendarConfirmed: false,
    durationMinutes: 15,
    timezone: input.timezone,
    requestedDate: input.requestedDate,
    requestedSlotLocal: input.requestedSlotLocal,
  };

  if (!supabase || !integrations.databaseConfigured) {
    return NextResponse.json(
      {
        ok: true,
        referenceCode,
        persisted: false,
        status: "unconfigured",
        message:
          "Discovery meeting request validated locally, but live calendar availability and database storage are not configured. This 15-minute slot is NOT booked or confirmed.",
        integrations: {
          databaseConfigured: false,
          calendarConfigured: integrations.calendarConfigured,
          emailConfigured: integrations.emailConfigured,
        },
        data: payload,
      },
      { status: 202 }
    );
  }

  const { error } = await supabase.from("discovery_bookings").insert({
    reference_code: referenceCode,
    full_name: input.fullName,
    work_email: input.workEmail,
    company_name: input.companyName,
    topic: input.topic,
    visitor_timezone: input.timezone,
    requested_date: input.requestedDate,
    requested_slot_local: input.requestedSlotLocal,
    duration_minutes: 15,
    booking_status: "pending_calendar_confirmation",
    calendar_provider: process.env.CALENDAR_PROVIDER || null,
    notes: input.notes || null,
  });

  if (error) {
    return NextResponse.json(
      {
        ok: false,
        referenceCode,
        persisted: false,
        status: "error",
        message: "Unable to save your scheduling request right now.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      referenceCode,
      persisted: true,
      status: "persisted",
      message: integrations.calendarConfigured
        ? "Discovery request saved as pending calendar confirmation."
        : "Discovery request saved in database as pending calendar confirmation. Live calendar integration is not yet connected, so no invite has been issued.",
      integrations: {
        databaseConfigured: true,
        calendarConfigured: integrations.calendarConfigured,
        emailConfigured: integrations.emailConfigured,
      },
      data: payload,
    },
    { status: 201 }
  );
}
