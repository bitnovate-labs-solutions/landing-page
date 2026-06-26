import { NextRequest, NextResponse } from "next/server";

const LOOPS_CREATE_URL = "https://app.loops.so/api/v1/contacts/create";
const LOOPS_UPDATE_URL = "https://app.loops.so/api/v1/contacts/update";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  const apiKey = process.env.LOOPS_API_KEY;
  const mailingListId = process.env.LOOPS_MAILING_LIST_ID;

  if (!apiKey) {
    console.error("LOOPS_API_KEY is not configured");
    return NextResponse.json(
      { success: false, message: "Waitlist is not configured yet." },
      { status: 503 }
    );
  }

  let body: { email?: string; firstName?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  const email = body.email?.trim().toLowerCase();
  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { success: false, message: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const contactPayload: Record<string, unknown> = {
    email,
    source: "landing-page-waitlist",
    userGroup: "waitlist",
    subscribed: true,
  };

  if (body.firstName?.trim()) {
    contactPayload.firstName = body.firstName.trim();
  }

  if (mailingListId) {
    contactPayload.mailingLists = { [mailingListId]: true };
  }

  try {
    const createRes = await fetch(LOOPS_CREATE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(contactPayload),
    });

    const createData = await createRes.json();

    if (createRes.ok && createData.success) {
      return NextResponse.json({ success: true });
    }

    // Contact may already exist — update instead (idempotent)
    if (createRes.status === 409 || createData.message?.includes("already")) {
      const updateRes = await fetch(LOOPS_UPDATE_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(contactPayload),
      });

      const updateData = await updateRes.json();

      if (updateRes.ok && updateData.success) {
        return NextResponse.json({ success: true });
      }

      return NextResponse.json(
        {
          success: false,
          message: updateData.message ?? "Failed to update contact.",
        },
        { status: updateRes.status }
      );
    }

    if (createRes.status === 429) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many signups. Please try again in a little while.",
        },
        { status: 429 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: createData.message ?? "Failed to join waitlist.",
      },
      { status: createRes.status }
    );
  } catch (error) {
    console.error("Loops API error:", error);
    return NextResponse.json(
      { success: false, message: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
