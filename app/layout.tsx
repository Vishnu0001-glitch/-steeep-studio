import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Motion } from "@/components/Motion";
import { Analytics } from "@/components/Analytics";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { siteUrl, title, description } from "@/config/site";

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--inter",
  display: "swap",
});
const instrument = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--instrument",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: "%s — Steeep Studio" },
  description,
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Steeep Studio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/share.jpg",
        width: 1200,
        height: 630,
        alt: "Steeep Studio — Websites that turn visitors into customers.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/share.jpg"],
  },
};
export const viewport: Viewport = { themeColor: "#f8f6f0" };
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={inter.variable + " " + instrument.variable}>
      <body>
        <Motion />
        <Analytics />
        <VercelAnalytics />
        {children}
      </body>
    </html>
  );
}
