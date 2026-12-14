import { describe, expect, it } from "vitest";

import { HOME_PATH, safeNextPath } from "./next-path";

describe("safeNextPath", () => {
  it("keeps a path to the documents, under the base path", () => {
    expect(safeNextPath("/documents")).toBe("/texflow/documents");
    expect(safeNextPath("/documents/cm1abc2def3")).toBe("/texflow/documents/cm1abc2def3");
  });

  it("keeps a path that already carries the base path", () => {
    expect(safeNextPath("/texflow/documents")).toBe("/texflow/documents");
    expect(safeNextPath("/texflow/documents/cm1abc2def3")).toBe(
      "/texflow/documents/cm1abc2def3",
    );
  });

  it("keeps only the path of an absolute URL: never another site", () => {
    expect(safeNextPath("http://localhost:3000/texflow/documents/cm1abc2def3")).toBe(
      "/texflow/documents/cm1abc2def3",
    );
    expect(safeNextPath("https://evil.example/documents/cm1abc2def3")).toBe(
      "/texflow/documents/cm1abc2def3",
    );
  });

  it.each([
    ["another site, protocol-relative", "//evil.example/elsewhere"],
    ["another site, with backslashes", "\\\\evil.example/elsewhere"],
    ["a page outside the documents", "/api/auth/signout"],
    ["a path that climbs out", "/documents/../api/auth/signout"],
    ["a script URL", "javascript:alert(1)"],
    ["nothing", undefined],
  ])("falls back to the documents for %s", (_label, raw) => {
    expect(safeNextPath(raw)).toBe(HOME_PATH);
    expect(HOME_PATH).toBe("/texflow/documents");
  });
});
