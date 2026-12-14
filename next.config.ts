import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  ...(process.env.NEXT_EXPORT ? { output: "export" as const } : {}),
  trailingSlash: false,
};

export default withNextIntl(nextConfig);
