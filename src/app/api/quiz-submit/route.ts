import { NextRequest, NextResponse } from "next/server";

// Quiz lead capture — POSTed when user completes Step 6 (email input)
// POST /api/quiz-submit
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, firstName, answers, result } = body;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Valid email required" }, { status: 422 });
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
          source: "quiz-lead",
          timestamp: new Date().toISOString(),
          email,
          firstName,
          answers,
          eligible: result?.eligible,
          urgency: result?.urgency,
          tags: ["quiz-lead", result?.eligible ? "eligible" : "review-needed"],
        }),
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[/api/quiz-submit]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
