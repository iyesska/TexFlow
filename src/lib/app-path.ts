/**
 * The path the application is served under, shared by `next.config.ts` and the browser
 * code. Next.js rewrites `next/link` and `redirect`, but not `fetch` or an image source,
 * so every client URL goes through `appPath`.
 */
export const APP_BASE_PATH = "/texflow";

/** `path` as the browser must ask for it. Absolute URLs are left alone. */
export function appPath(path: string): string {
  return path.startsWith("/") ? `${APP_BASE_PATH}${path}` : path;
}
