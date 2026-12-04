import { NextResponse } from "next/server";
import { subscribeSchema } from "@/lib/subscription";

export async function POST(request: Request) {
  const parsed = subscribeSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ message: "Enter a valid email and confirm your consent." }, { status: 400 });

  const apiKey = process.env.KIT_API_KEY;
  const formId = parsed.data.source === "newsletter" ? process.env.KIT_FORM_ID_NEWSLETTER : process.env.KIT_FORM_ID_APP_WAITLIST;
  if (!apiKey || !formId) {
    return NextResponse.json({ message: "The list is being connected. Please check back soon." }, { status: 503 });
  }

  const response = await fetch(`https://api.kit.com/v4/forms/${formId}/subscribers`, {
    method: "POST",
    headers: { "content-type": "application/json", "X-Kit-Api-Key": apiKey },
    body: JSON.stringify({ email_address: parsed.data.email }),
    cache: "no-store"
  });
  if (!response.ok) return NextResponse.json({ message: "We couldn’t add you just now. Please try again." }, { status: 502 });
  return NextResponse.json({ message: "Welcome to MahjDojo — please check your inbox." });
}
