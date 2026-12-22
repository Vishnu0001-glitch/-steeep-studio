import { createHash } from "node:crypto";
import { owner, emailPattern } from "@/config/studio";
import { message, type Enquiry } from "./enquiry";

// Only imported by the server page and route handler.
export function mailReady() {
  return Boolean(
    owner.email &&
    process.env.RESEND_API_KEY?.trim() &&
    emailPattern.test(process.env.RESEND_FROM_EMAIL || ""),
  );
}
export async function deliver(data: Enquiry) {
  const payload = JSON.stringify({
    from: process.env.RESEND_FROM_EMAIL,
    to: [owner.email],
    reply_to: data.email,
    subject: "Website enquiry for Steeep Studio",
    text: message(data),
  });
  const key = createHash("sha256").update(payload).digest("hex");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(10000),
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + process.env.RESEND_API_KEY,
      "Idempotency-Key": "studio-" + key,
    },
    body: payload,
  });
  if (!response.ok) return false;
  const result = await response.json();
  return typeof result?.id === "string" && result.id.trim().length > 0;
}
