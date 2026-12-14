import type { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handler = createMiddleware(routing);

/** Next 16 proxy convention (formerly middleware): locale negotiation + redirects */
export default function proxy(request: NextRequest) {
  return handler(request);
}

export const config = {
  matcher: ["/", "/(en|zh)/:path*"],
};
