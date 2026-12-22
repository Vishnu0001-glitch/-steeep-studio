import { test, expect } from "@playwright/test";
import { owner } from "@/config/studio";
import { validate, whatsappUrl, mailtoUrl, message } from "@/lib/enquiry";
import { POST } from "@/app/api/enquiry/route";

const enquiry = {
  name: "Test Visitor",
  business: "Tea & Cakes",
  category: "Café",
  plan: "Business",
  features: ["Menu", "Google Maps"],
  project: "ember-and-oak",
  phone: "+1 202 555 0100",
  email: "test+contact@example.test",
  note: "Menu + bookings\n₹ & #1",
};
test("WhatsApp and mailto preserve all fields and Unicode", () => {
  const checked = validate(enquiry, true);
  if (!checked.ok) throw Error(checked.error);
  const text = message(checked.data);
  expect(text).toBe(
    [
      "Hello Steeep Studio!",
      "",
      "I am interested in getting a website for my business.",
      "",
      "Name — Test Visitor",
      "Business Name — Tea & Cakes",
      "Business Category — Café",
      "Budget — Business (₹9,999 onwards)",
      "Required Features — Menu, Google Maps",
      "Design Reference — Ember & Oak",
      "Project Description — Menu + bookings\n₹ & #1",
      "Phone — +1 202 555 0100",
      "Email — test+contact@example.test",
      "",
      "Please share more details regarding my project.",
    ].join("\n"),
  );
  const wa = new URL(whatsappUrl("12025550100", text));
  expect(wa.origin + wa.pathname).toBe("https://wa.me/12025550100");
  expect(wa.searchParams.get("text")).toBe(text);
  expect(
    new URL(mailtoUrl("team@example.test", text)).searchParams.get("body"),
  ).toBe(text);
  expect(whatsappUrl("", text)).toBe("");
  expect(mailtoUrl("", text)).toBe("");
  expect(validate({ ...enquiry, email: "" }, false).ok).toBe(true);
});
test("server validates, rejects spam and handles provider failure and retries privately", async () => {
  const origin = "https://studio.test";
  const send = (body: unknown, extra: Record<string, string> = {}) =>
    POST(
      new Request(origin + "/api/enquiry", {
        method: "POST",
        headers: { origin, "content-type": "application/json", ...extra },
        body: typeof body === "string" ? body : JSON.stringify(body),
      }),
    );
  const fetchOriginal = globalThis.fetch;
  const saved = {
    email: owner.email,
    key: process.env.RESEND_API_KEY,
    from: process.env.RESEND_FROM_EMAIL,
  };
  let outcome = "failure";
  const keys: string[] = [];
  const requests: string[] = [];
  globalThis.fetch = async (url, init) => {
    if (String(url) !== "https://api.resend.com/emails")
      throw Error("Unexpected request");
    keys.push(new Headers(init?.headers).get("Idempotency-Key") || "");
    requests.push(String(init?.body));
    if (outcome === "timeout") throw Error("Private error");
    if (outcome === "failure")
      return Response.json({ error: "Private error" }, { status: 500 });
    return Response.json(outcome === "accepted" ? { id: "test-only" } : {});
  };
  try {
    owner.email = "team@example.test";
    process.env.RESEND_API_KEY = "";
    expect((await send(enquiry)).status).toBe(503);
    process.env.RESEND_API_KEY = "test-only";
    process.env.RESEND_FROM_EMAIL = "from@example.test";
    expect(
      (await send(enquiry, { origin: "https://untrusted.test" })).status,
    ).toBe(403);
    expect((await send(enquiry, { "content-type": "text/plain" })).status).toBe(
      415,
    );
    expect((await send("a".repeat(8193))).status).toBe(413);
    expect((await send("{")).status).toBe(400);
    expect((await send({ ...enquiry, website: "bot" })).status).toBe(400);
    for (const invalid of [
      { name: " " },
      { business: "" },
      { category: "unknown" },
      { email: "" },
      { email: "bad\n@example.test" },
      { phone: "123" },
      { note: "x".repeat(751) },
      { project: "unknown" },
      { plan: "unknown" },
      { features: ["unlisted"] },
    ]) {
      expect((await send({ ...enquiry, ...invalid })).status).toBe(422);
    }
    expect(requests).toHaveLength(0);
    for (outcome of ["failure", "timeout", "missing-id"]) {
      const reply = await send(enquiry);
      expect(reply.status).toBe(502);
      expect(await reply.text()).not.toContain("Private error");
    }
    outcome = "accepted";
    for (let i = 0; i < 2; i++)
      expect(await (await send(enquiry)).json()).toEqual({ accepted: true });
    expect(new Set(keys).size).toBe(1);
    expect(keys[0]).toMatch(/^studio-[0-9a-f]{64}$/);
    expect(JSON.parse(requests[0])).toMatchObject({
      from: "from@example.test",
      to: ["team@example.test"],
      reply_to: enquiry.email,
      text: message(enquiry),
    });
    expect((await send(enquiry)).status).toBe(429);
    expect(requests).toHaveLength(5);
  } finally {
    globalThis.fetch = fetchOriginal;
    owner.email = saved.email;
    if (saved.key === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = saved.key;
    if (saved.from === undefined) delete process.env.RESEND_FROM_EMAIL;
    else process.env.RESEND_FROM_EMAIL = saved.from;
  }
});
