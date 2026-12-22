// This module is safe for the browser. Keep Resend credentials in lib/mail.ts.
const digits = (process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || "").replace(
  /[ ()+-]/g,
  "",
);
export const emailPattern = /^[^\s<>@,;:]+@[^\s<>@,;:]+\.[^\s<>@,;:]+$/;
const address = process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() || "";
function profile(value: string | undefined, host: string) {
  try {
    const url = new URL(value || "");
    if (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      (url.hostname === host || url.hostname.endsWith("." + host)) &&
      url.pathname.length > 1
    )
      return url.href;
  } catch {
    /* Missing profiles remain hidden. */
  }
  return "";
}
export const owner = {
  whatsapp: /^[1-9]\d{7,14}$/.test(digits) ? digits : "",
  email: emailPattern.test(address) ? address : "",
  instagram: profile(process.env.NEXT_PUBLIC_INSTAGRAM_URL, "instagram.com"),
  linkedin: profile(process.env.NEXT_PUBLIC_LINKEDIN_URL, "linkedin.com"),
  location: "Hyderabad, India",
  // Publish these only after the pages exist.
  privacy: "",
  terms: "",
};
export const intro =
  "Based in Hyderabad, Steeep Studio helps local businesses build a professional online presence through thoughtful design, reliable development and websites built around real customer needs.";
export const pricing = [
  {
    name: "Starter",
    amount: 4999,
    summary: "Introduce your business on one page.",
    inherits: [] as string[],
    includes: [
      "Single-page business website",
      "Mobile-friendly design",
      "WhatsApp integration",
      "Google Maps integration",
      "Basic SEO",
    ],
  },
  {
    name: "Business",
    amount: 9999,
    summary: "Show your services and take enquiries.",
    inherits: [] as string[],
    includes: [
      "Up to five pages",
      "Custom design",
      "Interactive gallery",
      "Enquiry forms",
      "Digital menu",
      "Basic animations",
    ],
  },
  {
    name: "Premium",
    amount: 19999,
    summary: "Take bookings or sell online.",
    inherits: [] as string[],
    includes: [
      "Advanced custom design",
      "Booking or e-commerce functionality",
      "Content management",
      "Advanced animations",
      "Performance optimization",
    ],
  },
];
// Only confirmed terms and inherited features should be added here.
export const policies = {
  "Delivery timeframe": "",
  Revisions: "",
  "Post-launch support": "",
  "Payment terms": "",
  "Maintenance charges": "",
  "Website ownership": "",
};
export const extras = [
  ["Domain", "Annual renewal at your registrar’s rate"],
  ["Hosting", "Based on your traffic and provider"],
  [
    "Third-party services",
    "Charged by the provider for any paid tools you choose",
  ],
];
export const rupees = (amount: number) => "₹" + amount.toLocaleString("en-IN");
export const founder = {
  name: "",
  role: "",
  portrait: "",
  introduction: "",
  skills: "",
  experience: "",
  instagram: "",
  linkedin: "",
};
export type CaseStudy = {
  name: string;
  overview: string;
  requirements: string;
  challenges: string;
  solution: string;
  features: string[];
  desktop: string;
  mobile: string;
  results: string[];
  url: string;
};
export type Testimonial = {
  client: string;
  business: string;
  portrait?: string;
  review: string;
  rating?: number;
  projectUrl?: string;
};
export const caseStudies: CaseStudy[] = [];
export const testimonials: Testimonial[] = [];
export const analyticsId =
  process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true" &&
  /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "")
    ? process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
    : "";
