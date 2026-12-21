import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  outputFileTracingRoot: process.cwd(),
  // Windows can present synced OneDrive folders as links to Next's cache cleaner.
  cleanDistDir: !(process.platform === "win32" && /[\\/]OneDrive([\\/]| - )/i.test(process.cwd())),
  poweredByHeader: false,
  experimental: { cpus: 3 },
};
export default config;
