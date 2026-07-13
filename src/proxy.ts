import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next.js 16 renamed the "middleware" file convention to "proxy".
// next-intl's handler is unchanged; it negotiates and prefixes the locale.
export default createMiddleware(routing);

export const config = {
  // Run on every path except API routes, Next internals and files with an
  // extension (static assets such as /brand/*.png and /cv/*.pdf).
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
