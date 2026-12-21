import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Motion } from "@/components/Motion";

const url =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  "http://localhost:3000";
const title = "Steeep Studio — Web design & development in Hyderabad";
const description =
  "Explore seven interactive concept websites and plan a custom website for your business with Steeep Studio, an independent studio in Hyderabad, India.";
export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: title, template: "%s — Steeep Studio" },
  description,
  openGraph: {
    title,
    description,
    siteName: "Steeep Studio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/share.jpg",
        width: 1200,
        height: 630,
        alt: "Steeep Studio — Good businesses deserve better websites.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#f8f6f0" };
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body>
        <Motion />
        {children}
      </body>
    </html>
  );
}
