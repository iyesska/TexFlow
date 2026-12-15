import { appPath } from "@/lib/app-path";

/**
 * The sign-in page for a signed-out visitor, base path included. Built from the request
 * href and origin rather than by replacing `nextUrl.pathname`: on Vercel the rewritten
 * request already carries /texflow in the pathname, so replacing it would drop the base
 * path and send the visitor outside the application.
 */
export function signInUrl(href: string, origin: string): URL {
  const url = new URL(appPath("/login"), origin);
  url.searchParams.set("callbackUrl", href);
  return url;
}

/** The documents page for a signed-in visitor of an account page. */
export function documentsUrl(origin: string): URL {
  return new URL(appPath("/documents"), origin);
}
