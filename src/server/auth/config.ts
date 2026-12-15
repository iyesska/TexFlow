import { CredentialsSignin, type NextAuthConfig } from "next-auth";

import { appPath } from "@/lib/app-path";

/**
 * The part of the Auth.js configuration that needs no database: enough to read a
 * session token. The proxy uses only this; ./index.ts adds the adapter and providers.
 */

const PROTECTED = /^\/(?:texflow\/)?documents(?:\/|$)/;
const ACCOUNT_PAGES = new Set(["/login", "/signup", "/texflow/login", "/texflow/signup"]);
const THIRTY_DAYS = 30 * 24 * 60 * 60;

export const authConfig = {
  // Auth.js resolves this against the app root. The proxy builds its own redirect with
  // appPath(), because a rewritten request already carries /texflow in `pathname` and
  // assigning `nextUrl.pathname` would drop it.
  pages: { signIn: "/login" },
  // Sign-in with a password requires session tokens rather than database sessions.
  session: { strategy: "jwt", maxAge: THIRTY_DAYS },
  providers: [],
  logger: {
    // A wrong password is the visitor's mistake, not the server's: the form says so.
    error(error) {
      if (!(error instanceof CredentialsSignin)) console.error(error);
    },
  },
  callbacks: {
    /** The proxy's optimistic check. Pages and API routes check the session again. */
    authorized({ auth, request }) {
      const { pathname, href, origin } = request.nextUrl;
      if (ACCOUNT_PAGES.has(pathname) && auth?.user) {
        return Response.redirect(new URL(appPath("/documents"), origin));
      }
      if (PROTECTED.test(pathname) && !auth?.user) {
        const signIn = new URL(appPath("/login"), origin);
        signIn.searchParams.set("callbackUrl", href);
        return Response.redirect(signIn);
      }
      return true;
    },
    jwt({ token, user }) {
      if (user?.id) token.sub = user.id;
      return token;
    },
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      return session;
    },
  },
} satisfies NextAuthConfig;
