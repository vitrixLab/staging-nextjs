import { NextResponse } from "next/server";

export const runtime = "nodejs";

const DEFAULT_WEBHOOK_URL =
  "https://services.leadconnectorhq.com/hooks/dtvuifjOwKjniV5fJ0mr/webhook-trigger/6eea569a-af58-4eec-b922-afc51822d45a";

const ALLOWED_FIELDS = new Set([
  "contact_name",
  "company",
  "email",
  "phone",
  "event_date",
  "event_location",
  "event_type",
  "attendance",
  "services",
  "event_details",
]);

const REQUIRED_FIELDS = [
  "contact_name",
  "email",
  "phone",
  "event_date",
  "event_location",
  "event_type",
  "attendance",
] as const;

const MAX_LENGTHS: Record<string, number> = {
  contact_name: 200,
  company: 200,
  email: 320,
  phone: 50,
  event_date: 50,
  event_location: 300,
  event_type: 100,
  attendance: 100,
  services: 500,
  event_details: 5000,
};

function clean(value: unknown, maxLength: number): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, maxLength);
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const incoming = body as Record<string, unknown>;
  const payload: Record<string, string> = {};

  for (const [key, value] of Object.entries(incoming)) {
    if (!ALLOWED_FIELDS.has(key)) continue;

    const maxLength = MAX_LENGTHS[key] ?? 500;

    if (Array.isArray(value)) {
      const joined = value
        .map((item) => clean(item, maxLength))
        .filter((item): item is string => Boolean(item))
        .join(", ");
      if (joined) payload[key] = joined.slice(0, maxLength);
      continue;
    }

    const cleaned = clean(value, maxLength);
    if (cleaned) payload[key] = cleaned;
  }

  for (const field of REQUIRED_FIELDS) {
    if (!payload[field]) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 422 },
      );
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 422 },
    );
  }

  const webhookUrl = process.env.QUOTE_WEBHOOK_URL?.trim() || DEFAULT_WEBHOOK_URL;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "The quote service is unavailable. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "The quote service is unavailable. Please try again." },
      { status: 502 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
