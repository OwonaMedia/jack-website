import { NextResponse } from "next/server";

// Quote-request delivery.
//
// Data must never be lost silently (concept doc, risks section):
// - The request is validated on the server.
// - Delivery happens ONLY via a configured webhook (QUOTE_WEBHOOK_URL,
//   server-only env, e.g. an automation endpoint or an e-mail relay webhook).
// - If no delivery channel is configured, the API answers 503
//   { error: "delivery_not_configured" } and the form shows the visitor
//   direct WhatsApp / e-mail alternatives instead of a fake success.
// - If the webhook fails, the API answers 502 and the form says so.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_LEN = { name: 120, email: 200, phone: 40, company: 160, service: 80, budget: 80, message: 5000 } as const;

// Simple in-memory rate limit (per instance): 10 requests / 10 minutes / IP.
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  return list.length > 10;
}

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: the hidden "website" field is only filled by simple bots.
  // Answer 200 so the bot moves on; nothing is delivered or stored.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const data = {
    name: clean(body.name, MAX_LEN.name),
    email: clean(body.email, MAX_LEN.email),
    phone: clean(body.phone, MAX_LEN.phone),
    company: clean(body.company, MAX_LEN.company),
    service: clean(body.service, MAX_LEN.service),
    budget: clean(body.budget, MAX_LEN.budget),
    message: clean(body.message, MAX_LEN.message),
    consent: body.consent === true || body.consent === "on" || body.consent === "true",
  };

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
  if (!data.name || !emailOk || !data.service || !data.message || !data.consent) {
    return NextResponse.json({ error: "validation_failed" }, { status: 400 });
  }

  const webhook = process.env.QUOTE_WEBHOOK_URL || "";
  if (!webhook) {
    return NextResponse.json({ error: "delivery_not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.QUOTE_WEBHOOK_SECRET ? { Authorization: `Bearer ${process.env.QUOTE_WEBHOOK_SECRET}` } : {}),
      },
      body: JSON.stringify({
        source: "jack.owona.de quote form",
        receivedAt: new Date().toISOString(),
        locale: clean(body.locale, 5) || undefined,
        ...data,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
