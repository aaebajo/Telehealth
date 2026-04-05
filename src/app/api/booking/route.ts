import { NextRequest, NextResponse } from "next/server";

// CRM Webhook stub — set CRM_WEBHOOK_URL in .env.local
// POST /api/booking
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate required fields
    const required = ["firstName", "lastName", "email", "phone"];
    const missing = required.filter((f) => !body[f]);
    if (missing.length) {
      return NextResponse.json(
        { error: `Missing required fields: ${missing.join(", ")}` },
        { status: 422 }
      );
    }

    // Forward to CRM webhook
    const webhookUrl = process.env.CRM_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.CRM_WEBHOOK_SECRET
            ? { "X-Webhook-Secret": process.env.CRM_WEBHOOK_SECRET }
            : {}),
        },
        body: JSON.stringify({
          source: "booking",
          timestamp: new Date().toISOString(),
          ...body,
        }),
      });
    }

    // Generate a mock booking ID
    const bookingId = `CM-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json({ success: true, bookingId });
  } catch (error) {
    console.error("[/api/booking]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
