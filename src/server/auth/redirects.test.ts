import { describe, expect, it } from "vitest";

import { documentsUrl, signInUrl } from "./redirects";

describe("signInUrl", () => {
  it("keeps the base path and the page the visitor asked for", () => {
    const url = signInUrl(
      "https://yesska.org/texflow/documents/cm1abc2def3",
      "https://yesska.org",
    );

    expect(url.pathname).toBe("/texflow/login");
    expect(url.searchParams.get("callbackUrl")).toBe(
      "https://yesska.org/texflow/documents/cm1abc2def3",
    );
  });

  it("works when the request arrives without the base path", () => {
    expect(signInUrl("/documents/cm1abc2def3", "http://localhost:3000").pathname).toBe(
      "/texflow/login",
    );
  });
});

describe("documentsUrl", () => {
  it("returns to the documents under the base path", () => {
    expect(documentsUrl("https://yesska.org").pathname).toBe("/texflow/documents");
  });
});
