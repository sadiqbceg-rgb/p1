import { NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * Contact endpoint.
 *
 * No mail provider or credentials shipped with this project, so nothing is
 * hard-coded here. Delivery is opt-in via a single server-only environment
 * variable:
 *
 *   CONTACT_WEBHOOK_URL — any endpoint accepting a JSON POST
 *                         ({ name, email, message }). Formspree, Resend via a
 *                         proxy, a Zapier/Make hook, or your own service.
 *
 * While that is unset the route reports `configured: false` and the client
 * falls back to a mailto: handoff, so the form is never a dead end and never
 * claims a message was delivered when it wasn't.
 */

const MAX_LENGTHS = { name: 100, email: 254, message: 5000 } as const;

// Deliberately permissive — matches the client check and rejects only what is
// obviously not an address. Real validation is the reply landing.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Payload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  /** Honeypot — must stay empty. */
  company?: unknown;
};

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: Payload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400 },
    );
  }

  // Bots fill every field they find; humans never see this one.
  if (asTrimmedString(body.company) !== "") {
    return NextResponse.json({ ok: true, configured: true });
  }

  const name = asTrimmedString(body.name);
  const email = asTrimmedString(body.email);
  const message = asTrimmedString(body.message);

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "missing_fields" },
      { status: 400 },
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, error: "invalid_email" },
      { status: 400 },
    );
  }

  if (
    name.length > MAX_LENGTHS.name ||
    email.length > MAX_LENGTHS.email ||
    message.length > MAX_LENGTHS.message
  ) {
    return NextResponse.json(
      { ok: false, error: "too_long" },
      { status: 413 },
    );
  }

  const endpoint = process.env.CONTACT_WEBHOOK_URL;

  if (!endpoint) {
    // 501: the request was fine, the server just has no delivery route.
    return NextResponse.json(
      { ok: false, configured: false },
      { status: 501 },
    );
  }

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ name, email, message }),
    });

    if (!upstream.ok) {
      // Upstream detail stays server-side; the client gets a generic failure.
      console.error(
        `Contact webhook responded ${upstream.status} ${upstream.statusText}`,
      );
      return NextResponse.json(
        { ok: false, configured: true },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, configured: true });
  } catch (error) {
    console.error("Contact webhook request failed", error);
    return NextResponse.json({ ok: false, configured: true }, { status: 502 });
  }
}
