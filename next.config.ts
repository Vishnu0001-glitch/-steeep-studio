import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  outputFileTracingRoot: process.cwd(),
  // Windows can present synced OneDrive folders as links to Next's cache cleaner.
  cleanDistDir: !(
    process.platform === "win32" &&
    /[\\/]OneDrive([\\/]| - )/i.test(process.cwd())
  ),
  poweredByHeader: false,
  async redirects() {
    const origin = process.env.NEXT_PUBLIC_SITE_URL;
    if (!origin || process.env.VERCEL_ENV === "preview") return [];
    const target = new URL(origin);
    if (target.protocol !== "https:") return [];
    return (process.env.REDIRECT_FROM_HOSTS || "")
      .split(",")
      .map((host) => host.trim().toLowerCase())
      .filter((host) => /^[a-z0-9.-]+$/.test(host) && host !== target.hostname)
      .map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host.replaceAll(".", "\\.") }],
        destination: target.origin + "/:path*",
        permanent: true,
      }));
  },
  experimental: { cpus: 3, inlineCss: true },
};
export default config;
