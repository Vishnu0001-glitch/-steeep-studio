import { pricing, rupees } from "./studio";
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ||
    (domain ? "https://" + domain : "http://localhost:3000"),
);
export const title = "Steeep Studio | Web Design & Development in Hyderabad";
export const description =
  "Steeep Studio creates custom, mobile-friendly websites for cafés, restaurants, salons and small businesses in Hyderabad. Websites starting at " +
  rupees(pricing[0].amount) +
  ".";
