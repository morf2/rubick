import { describe, expect, it } from "vitest";

import { getPublicationReadAccess } from "./access";

describe("publication access", () => {
  it("allows an authenticated editor to read drafts", () => {
    expect(getPublicationReadAccess(true)).toBe(true);
  });

  it("limits anonymous readers to published documents", () => {
    expect(getPublicationReadAccess(false)).toEqual({
      _status: {
        equals: "published",
      },
    });
  });
});
