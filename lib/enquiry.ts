import { emailPattern, pricing, rupees } from "@/config/studio";
import { projects } from "@/config/projects";

export const features = [
  "Menu",
  "Booking",
  "Online store",
  "Gallery",
  "WhatsApp",
  "Google Maps",
  "Other",
];
export const categories = [...projects.map((p) => p.kind), "Other"];
export const limits = {
  name: 80,
  business: 100,
  category: 40,
  plan: 30,
  project: 60,
  note: 750,
  email: 254,
  phone: 25,
};
type Field = keyof typeof limits;
export type Enquiry = Record<Field, string> & { features: string[] };
export type Validation =
  { ok: true; data: Enquiry } | { ok: false; error: string; field?: Field };

export function validate(input: unknown, requireEmail: boolean): Validation {
  if (!input || typeof input !== "object" || Array.isArray(input))
    return { ok: false, error: "Please check your enquiry." };
  const raw = input as Record<string, unknown>;
  const result = {} as Enquiry;
  for (const key of Object.keys(limits) as Field[]) {
    const s = raw[key] ?? "";
    if (
      typeof s !== "string" ||
      s.length > limits[key] ||
      Array.from(s).some(
        (c) =>
          (c.charCodeAt(0) < 32 && !"\t\r\n".includes(c)) ||
          c.charCodeAt(0) === 127,
      ) ||
      (key !== "note" && /[\r\n]/.test(s))
    )
      return {
        ok: false,
        error: "Check the length and formatting of this field.",
        field: key,
      };
    result[key] = s.trim();
  }
  if (!result.name)
    return { ok: false, error: "Enter your name.", field: "name" };
  if (!result.business)
    return { ok: false, error: "Enter your business name.", field: "business" };
  if (!categories.includes(result.category))
    return {
      ok: false,
      error: "Choose a business category.",
      field: "category",
    };
  if ((requireEmail || result.email) && !emailPattern.test(result.email))
    return {
      ok: false,
      error: "Enter an email address where we can reply.",
      field: "email",
    };
  if (
    result.phone &&
    (!/^\+?[\d ()-]+$/.test(result.phone) ||
      !/^\d{7,15}$/.test(result.phone.replace(/\D/g, "")))
  )
    return {
      ok: false,
      error: "Check your phone number, including the country code.",
      field: "phone",
    };
  if (result.plan && !pricing.some((p) => p.name === result.plan))
    return { ok: false, error: "Choose an available package.", field: "plan" };
  if (result.project && !projects.some((p) => p.slug === result.project))
    return {
      ok: false,
      error: "Choose an available design.",
      field: "project",
    };
  if (
    !Array.isArray(raw.features) ||
    raw.features.length > features.length ||
    !raw.features.every((v) => features.includes(v))
  )
    return { ok: false, error: "Check your feature selections." };
  result.features = features.filter((f) =>
    (raw.features as string[]).includes(f),
  );
  return { ok: true, data: result };
}
export function message(data: Enquiry) {
  const tier = pricing.find((p) => p.name === data.plan);
  const reference = projects.find((p) => p.slug === data.project);
  return [
    "Hello Steeep Studio!",
    "",
    "I am interested in getting a website for my business.",
    "",
    "Name — " + data.name,
    "Business Name — " + data.business,
    "Business Category — " + data.category,
    "Budget — " +
      (tier
        ? tier.name + " (" + rupees(tier.amount) + " onwards)"
        : "I’d like advice"),
    "Required Features — " +
      (data.features.join(", ") || "Open to suggestions"),
    "Design Reference — " + (reference?.name || "No preference"),
    "Project Description — " + (data.note || "To discuss"),
    ...(data.phone ? ["Phone — " + data.phone] : []),
    ...(data.email ? ["Email — " + data.email] : []),
    "",
    "Please share more details regarding my project.",
  ].join("\n");
}
export function whatsappUrl(number: string, text: string) {
  return number
    ? "https://wa.me/" + number + "?text=" + encodeURIComponent(text)
    : "";
}
export function mailtoUrl(email: string, text: string) {
  return email
    ? "mailto:" +
        email +
        "?subject=Website%20enquiry&body=" +
        encodeURIComponent(text)
    : "";
}
