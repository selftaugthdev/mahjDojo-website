"use client";

import { FormEvent, useState } from "react";

export function SignupForm({ source = "app-waitlist" }: { source?: "app-waitlist" | "newsletter" }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), source, consent: form.get("consent") === "on" })
    });
    const data = (await response.json()) as { message?: string };
    setMessage(data.message ?? (response.ok ? "You’re on the list." : "Please try again."));
    setStatus(response.ok ? "success" : "error");
    if (response.ok) event.currentTarget.reset();
  }

  return (
    <form className="signup-form" onSubmit={submit}>
      <div className="signup-row">
        <label className="sr-only" htmlFor={`${source}-email`}>Email address</label>
        <input id={`${source}-email`} name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        <button className="button button--gold" type="submit" disabled={status === "loading"}>{status === "loading" ? "Joining…" : source === "newsletter" ? "Send me the guide" : "Join the waitlist"}</button>
      </div>
      <label className="consent"><input type="checkbox" name="consent" required /> <span>I agree to receive MahjDojo learning and launch emails. I can unsubscribe anytime.</span></label>
      {message && <p className={`form-message form-message--${status}`} role="status">{message}</p>}
    </form>
  );
}
