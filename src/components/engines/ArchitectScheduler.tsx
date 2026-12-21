"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, Clock, Globe2, Loader2 } from "lucide-react";
import {
  detectBestTimezone,
  SCHEDULER_TIMEZONES,
} from "@/lib/engines/calculations";
import {
  discoveryBookingSchema,
  type DiscoveryBookingInput,
} from "@/lib/validation/engines";
import type { ApiActionResponse, SupportedTimezoneCode } from "@/types/database";
import { EngineStatusBanner } from "@/components/engines/EngineStatusBanner";
import { cn } from "@/lib/utils";

function nextBusinessDayIso(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  while (date.getDay() === 0 || date.getDay() === 6) {
    date.setDate(date.getDate() + 1);
  }
  return date.toISOString().slice(0, 10);
}

/**
 * Engine 3: Multi-Timezone 15-Minute Architect Discovery Scheduler.
 * Clearly distinguishes reference timezone windows from live calendar availability.
 */
export function ArchitectScheduler() {
  const [detectedIana, setDetectedIana] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [bookingState, setBookingState] = useState<{
    tone: "persisted" | "unconfigured" | "error";
    title: string;
    message: string;
    referenceCode?: string;
  } | null>(null);

  const {
    register,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<DiscoveryBookingInput>({
    resolver: zodResolver(discoveryBookingSchema),
    defaultValues: {
      fullName: "",
      workEmail: "",
      companyName: "",
      topic: "Architecture & Project Scoping (15 min)",
      timezone: "US EST",
      requestedDate: nextBusinessDayIso(),
      requestedSlotLocal: "10:15",
      notes: "",
    },
  });

  useEffect(() => {
    try {
      const iana = Intl.DateTimeFormat().resolvedOptions().timeZone;
      setDetectedIana(iana);
      const matched = detectBestTimezone(iana);
      const zone = SCHEDULER_TIMEZONES.find((z) => z.code === matched);
      setValue("timezone", matched);
      if (zone) {
        setValue("requestedSlotLocal", zone.referenceSlots[0]);
      }
    } catch {
      setDetectedIana(null);
    }
  }, [setValue]);

  const timezone = watch("timezone") as SupportedTimezoneCode;
  const selectedSlot = watch("requestedSlotLocal");
  const selectedDate = watch("requestedDate");

  const activeZone = useMemo(
    () =>
      SCHEDULER_TIMEZONES.find((z) => z.code === timezone) ?? SCHEDULER_TIMEZONES[0],
    [timezone]
  );

  const handleSelectTimezone = (code: SupportedTimezoneCode) => {
    setValue("timezone", code);
    const nextZone = SCHEDULER_TIMEZONES.find((z) => z.code === code);
    if (nextZone) {
      setValue("requestedSlotLocal", nextZone.referenceSlots[0]);
    }
  };

  const onSubmit = async (values: DiscoveryBookingInput) => {
    setSubmitting(true);
    setBookingState(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json()) as ApiActionResponse;
      if (!res.ok) {
        setBookingState({
          tone: "error",
          title: "Scheduling Request Failed",
          message: json.message || "Please verify your selected slot and contact details.",
        });
        return;
      }

      setBookingState({
        tone: json.persisted ? "persisted" : "unconfigured",
        title: json.persisted
          ? "Request Logged — Pending Calendar Confirmation"
          : "Slot Not Booked — Live Calendar Unconfigured",
        message: json.message,
        referenceCode: json.referenceCode,
      });
    } catch {
      setBookingState({
        tone: "error",
        title: "Network Error",
        message: "Unable to submit your scheduling request right now.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-6 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 lg:col-span-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] pb-5">
          <div>
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#1D4ED8]">
              ENGINE 03 / MULTI-TIMEZONE SCHEDULER
            </p>
            <h2 className="mt-1 font-heading text-[22px] font-bold tracking-[-0.02em] text-[#09090B]">
              Request a 15-Minute Architect Discovery Call
            </h2>
          </div>
          <Calendar className="h-5 w-5 text-zinc-400" strokeWidth={1.75} />
        </div>

        {/* Honest Calendar Notice */}
        <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-[12px] leading-relaxed text-amber-900">
          <strong>Reference windows only:</strong> Live calendar availability is
          not connected in this environment. Selecting a slot prepares a meeting
          request and does <strong>not</strong> reserve or confirm a calendar
          invitation.
        </div>

        {/* Timezone Selector */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
              <Globe2 className="h-3.5 w-3.5 text-[#1D4ED8]" strokeWidth={2} />
              <span>1. Select Timezone</span>
            </p>
            {detectedIana && (
              <span className="text-[11px] text-zinc-500">
                Browser detected: {detectedIana}
              </span>
            )}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {SCHEDULER_TIMEZONES.map((zone) => {
              const active = timezone === zone.code;
              return (
                <button
                  key={zone.code}
                  type="button"
                  onClick={() => handleSelectTimezone(zone.code)}
                  className={cn(
                    "rounded-lg border px-3 py-2.5 text-left transition-colors",
                    active
                      ? "border-[#09090B] bg-[#09090B] text-white"
                      : "border-[#E4E4E7] bg-[#FAFAFA] text-[#09090B] hover:border-zinc-400 hover:bg-white"
                  )}
                >
                  <span className="block font-heading text-[12px] font-bold">
                    {zone.code}
                  </span>
                  <span
                    className={cn(
                      "block text-[10px]",
                      active ? "text-zinc-300" : "text-zinc-500"
                    )}
                  >
                    {zone.city}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Date & Reference Slots */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="sch-date" className="block font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
              2. Preferred Date
            </label>
            <input
              id="sch-date"
              type="date"
              min={nextBusinessDayIso()}
              {...register("requestedDate")}
              className="mt-2.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
            />
            {errors.requestedDate && (
              <p className="mt-1 text-[12px] text-red-600">{errors.requestedDate.message}</p>
            )}
          </div>

          <div>
            <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
              3. Reference 15-Min Windows ({activeZone.code})
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {activeZone.referenceSlots.map((slot) => {
                const active = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setValue("requestedSlotLocal", slot)}
                    className={cn(
                      "inline-flex items-center justify-center gap-1 rounded-md border px-2 py-2 text-[12px] font-semibold transition-colors",
                      active
                        ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                        : "border-[#E4E4E7] bg-[#FAFAFA] text-[#09090B] hover:border-zinc-400 hover:bg-white"
                    )}
                  >
                    <Clock className="h-3 w-3 shrink-0" strokeWidth={2} />
                    <span>{slot}</span>
                  </button>
                );
              })}
            </div>
            {errors.requestedSlotLocal && (
              <p className="mt-1 text-[12px] text-red-600">
                {errors.requestedSlotLocal.message}
              </p>
            )}
          </div>
        </div>

        {/* Contact Details */}
        <div className="space-y-4 border-t border-[#E4E4E7] pt-6">
          <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#09090B]">
            4. Attendee Details
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="sch-name" className="block text-[12px] font-semibold text-[#09090B]">
                Full Name *
              </label>
              <input
                id="sch-name"
                type="text"
                {...register("fullName")}
                placeholder="Alex Morgan"
                className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
              />
              {errors.fullName && (
                <p className="mt-1 text-[12px] text-red-600">{errors.fullName.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="sch-email" className="block text-[12px] font-semibold text-[#09090B]">
                Work Email *
              </label>
              <input
                id="sch-email"
                type="email"
                {...register("workEmail")}
                placeholder="alex@company.com"
                className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
              />
              {errors.workEmail && (
                <p className="mt-1 text-[12px] text-red-600">{errors.workEmail.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="sch-company" className="block text-[12px] font-semibold text-[#09090B]">
                Company *
              </label>
              <input
                id="sch-company"
                type="text"
                {...register("companyName")}
                placeholder="Northwind Systems"
                className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
              />
              {errors.companyName && (
                <p className="mt-1 text-[12px] text-red-600">{errors.companyName.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="sch-topic" className="block text-[12px] font-semibold text-[#09090B]">
                Discussion Topic *
              </label>
              <select
                id="sch-topic"
                {...register("topic")}
                className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
              >
                <option value="Architecture & Project Scoping (15 min)">
                  Architecture &amp; Project Scoping (15 min)
                </option>
                <option value="Dedicated Engineering Team (ODC)">
                  Dedicated Engineering Team (ODC)
                </option>
                <option value="24/7 AMC & SLA Onboarding">
                  24/7 AMC &amp; SLA Onboarding
                </option>
                <option value="Cybersecurity / VAPT Assessment">
                  Cybersecurity / VAPT Assessment
                </option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="sch-notes" className="block text-[12px] font-semibold text-[#09090B]">
              Agenda Notes (Optional)
            </label>
            <textarea
              id="sch-notes"
              rows={2}
              {...register("notes")}
              placeholder="Any specific technical questions or links to prepare..."
              className="mt-1.5 w-full rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1D4ED8] focus:bg-white"
            />
          </div>
        </div>

        {bookingState && (
          <EngineStatusBanner
            tone={bookingState.tone}
            title={bookingState.title}
            message={bookingState.message}
            referenceCode={bookingState.referenceCode}
          />
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting Request...</span>
            </>
          ) : (
            <span>Request 15-Minute Slot</span>
          )}
        </button>
      </form>

      {/* Right Summary Panel */}
      <aside className="rounded-xl border border-[#E4E4E7] bg-white p-6 lg:sticky lg:top-24 lg:col-span-4">
        <p className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500">
          SELECTED DISCOVERY WINDOW
        </p>
        <h3 className="mt-1 font-heading text-[18px] font-bold text-[#09090B]">
          15-Minute Architect Session
        </h3>

        <dl className="mt-5 space-y-3 border-t border-[#E4E4E7] pt-4 text-[13px]">
          <div className="flex justify-between gap-2">
            <dt className="text-zinc-500">Timezone</dt>
            <dd className="font-semibold text-[#09090B]">
              {activeZone.code} ({activeZone.offsetLabel})
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-zinc-500">Preferred Date</dt>
            <dd className="font-semibold text-[#09090B]">{selectedDate || "—"}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-zinc-500">Reference Time</dt>
            <dd className="font-heading font-bold text-[#1D4ED8]">
              {selectedSlot || "—"} ({activeZone.city})
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-zinc-500">Duration</dt>
            <dd className="font-medium text-[#09090B]">15 Minutes</dd>
          </div>
          <div className="flex justify-between gap-2 border-t border-[#E4E4E7] pt-3">
            <dt className="text-zinc-500">Confirmation Status</dt>
            <dd className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-amber-800">
              Pending Calendar
            </dd>
          </div>
        </dl>

        <p className="mt-5 text-[11px] leading-relaxed text-zinc-500">
          Live Google/Outlook/Cal.com invite dispatch activates once
          `CALENDAR_PROVIDER` credentials are configured server-side.
        </p>
      </aside>
    </div>
  );
}
