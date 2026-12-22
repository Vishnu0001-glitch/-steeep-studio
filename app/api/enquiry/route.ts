import { createHash } from "node:crypto";
import { validate } from "@/lib/enquiry";
import { deliver, mailReady } from "@/lib/mail";

export const runtime = "nodejs";
const attempts = new Map<string, { count: number; until: number }>();
const maxBytes = 8192;

function limited(request: Request) {
  const now = Date.now();
  // A bounded, per-instance guard. Only trust the edge-provided address on Vercel.
  const source = process.env.VERCEL
    ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0]
    : null;
  const key = createHash("sha256")
    .update(source || "local")
    .digest("hex");
  for (const [id, v] of attempts) if (v.until <= now) attempts.delete(id);
  const entry = attempts.get(key) ?? { count: 0, until: now + 60000 };
  if (attempts.size >= 2000 && !attempts.has(key)) return true;
  attempts.set(key, entry);
  return ++entry.count > 5;
}

function fail(status: number, error: string) {
  return Response.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}
async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Empty body");
  const buffer = new Uint8Array(maxBytes);
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (size + value.length > maxBytes) {
      await reader.cancel();
      throw new RangeError();
    }
    buffer.set(value, size);
    size += value.length;
  }
  return JSON.parse(new TextDecoder().decode(buffer.subarray(0, size)));
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host") || new URL(request.url).host;
  if (
    !origin ||
    !["https://" + host, "http://" + host].includes(origin) ||
    request.headers.get("sec-fetch-site") === "cross-site"
  )
    return fail(403, "Please use the form on this website.");
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !==
    "application/json"
  )
    return fail(415, "Expected a JSON enquiry.");
  if (Number(request.headers.get("content-length")) > maxBytes)
    return fail(413, "Please shorten your enquiry.");
  let body: unknown;
  try {
    body = await readBody(request);
  } catch (error) {
    return error instanceof RangeError
      ? fail(413, "Please shorten your enquiry.")
      : fail(400, "Invalid enquiry.");
  }
  if (body && typeof body === "object" && "website" in body && body.website)
    return fail(400, "Unable to process this enquiry.");
  const checked = validate(body, true);
  if (!checked.ok) return fail(422, checked.error);
  if (!mailReady())
    return fail(503, "Email delivery is currently unavailable.");
  if (limited(request))
    return fail(429, "Please wait a minute before trying again.");
  try {
    if (await deliver(checked.data))
      return Response.json(
        { accepted: true },
        { headers: { "Cache-Control": "no-store" } },
      );
  } catch {
    /* Provider responses and enquiry content stay private. */
  }
  return fail(
    502,
    "We couldn’t confirm delivery. Please retry or open your email app.",
  );
}
