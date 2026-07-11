import { NextResponse } from "next/server";
import {
  buildInquiryEmail,
  createTransport,
  type InquiryPayload,
} from "../../lib/mailer";

export const runtime = "nodejs";

const INTEREST_OPTIONS = new Set([
  "Learning more",
  "A private room",
  "A shared room",
  "Scheduling a visit",
  "Availability for a family member",
]);

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const name = String(data.name || "").trim();
  const phone = String(data.phone || "").trim();
  const email = String(data.email || "").trim();
  const interest = String(data.interest || "").trim();
  const message = String(data.message || "").trim();

  if (!name || name.length > 120) {
    return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
  }

  if (!email || !isValidEmail(email) || email.length > 200) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }

  if (phone.length > 40) {
    return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  }

  if (!interest || !INTEREST_OPTIONS.has(interest)) {
    return NextResponse.json({ error: "Please choose a valid interest." }, { status: 400 });
  }

  if (message.length > 4000) {
    return NextResponse.json({ error: "Message is too long." }, { status: 400 });
  }

  const payload: InquiryPayload = {
    name,
    phone,
    email,
    interest,
    message,
  };

  try {
    const transport = createTransport();
    const mail = buildInquiryEmail(payload);
    await transport.sendMail(mail);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form email failed:", error);
    return NextResponse.json(
      {
        error:
          "We couldn’t send your inquiry right now. Please call or email Blue Orchid directly.",
      },
      { status: 500 },
    );
  }
}
