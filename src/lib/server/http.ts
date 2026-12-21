import crypto from "node:crypto";
import { NextResponse } from "next/server";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 30;
const buckets = new Map<string, { count: number; resetAt: number }>();

/**
 * Lightweight in-memory rate guard for single-instance protection.
 * For multi-region production traffic, pair with Redis / edge WAF rate limiting.
 */
export function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const entry = buckets.get(key);
  if (!entry || now > entry.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

export function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "local";
}

export function generateReferenceCode(prefix: string): string {
  const token = crypto.randomBytes(3).toString("hex").toUpperCase();
  const year = new Date().getUTCFullYear();
  return `JZS-${prefix}-${year}-${token}`;
}

export async function readSafeJson(
  request: Request,
  maxBytes = 32_768
): Promise<{ ok: true; data: unknown } | { ok: false; response: NextResponse }> {
  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > maxBytes) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          ok: false,
          persisted: false,
          status: "validation_error",
          message: "Request payload exceeds the maximum allowed size.",
        },
        { status: 413 }
      ),
    };
  }

  try {
    const raw = await request.text();
    if (raw.length > maxBytes) {
      return {
        ok: false,
        response: NextResponse.json(
          {
            ok: false,
            persisted: false,
            status: "validation_error",
            message: "Request payload exceeds the maximum allowed size.",
          },
          { status: 413 }
        ),
      };
    }
    return { ok: true, data: JSON.parse(raw) };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        {
          ok: false,
          persisted: false,
          status: "validation_error",
          message: "Invalid JSON request body.",
        },
        { status: 400 }
      ),
    };
  }
}

export function rateLimitedResponse() {
  return NextResponse.json(
    {
      ok: false,
      persisted: false,
      status: "error",
      message: "Too many requests. Please wait a minute before retrying.",
    },
    { status: 429 }
  );
}
