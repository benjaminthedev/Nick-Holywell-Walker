import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    return NextResponse.json(
      { success: false, message: "Contact form is not configured." },
      { status: 500 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request." },
      { status: 400 },
    );
  }

  // Honeypot — bots fill this; real users never see it
  if (body.botcheck) {
    return NextResponse.json({ success: true });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const message = String(body.message || "").trim();

  if (!name || !email) {
    return NextResponse.json(
      { success: false, message: "Name and email are required." },
      { status: 400 },
    );
  }

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      name,
      email,
      message,
      from_name: "nickholywellwalker.com",
      subject: `Website message from ${name}`,
    }),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    return NextResponse.json(
      { success: false, message: "Failed to send message." },
      { status: 502 },
    );
  }

  return NextResponse.json({ success: true });
}
