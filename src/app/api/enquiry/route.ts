import { NextRequest, NextResponse } from "next/server";

interface EnquiryBody {
  name?: unknown;
  phone?: unknown;
  city?: unknown;
  service?: unknown;
  message?: unknown;
  email?: unknown;
  website?: unknown;
}

const MAX_SHORT = 500;
const MAX_MESSAGE = 2000;

function trimStr(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function POST(request: NextRequest) {
  try {
    const body: EnquiryBody = await request.json();

    // Honeypot — bots that fill hidden fields get a silent success.
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = trimStr(body.name, MAX_SHORT);
    const phone = trimStr(body.phone, MAX_SHORT);

    if (!name) {
      return NextResponse.json(
        { ok: false, error: "Name is required." },
        { status: 400 },
      );
    }

    if (!phone) {
      return NextResponse.json(
        { ok: false, error: "Phone number is required." },
        { status: 400 },
      );
    }

    const enquiry = {
      name,
      phone,
      city: trimStr(body.city, MAX_SHORT) || undefined,
      service: trimStr(body.service, MAX_SHORT) || undefined,
      message: trimStr(body.message, MAX_MESSAGE) || undefined,
      email: trimStr(body.email, MAX_SHORT) || undefined,
    };

    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;

    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiry),
      });

      if (!res.ok) {
        console.error("Webhook responded with status", res.status);
        return NextResponse.json(
          { ok: false, error: "Unable to submit enquiry. Please try again." },
          { status: 500 },
        );
      }
    } else {
      console.log("[Enquiry received]", enquiry);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Enquiry route error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to submit enquiry. Please try again." },
      { status: 500 },
    );
  }
}
