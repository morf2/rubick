import { ValidationError } from "payload";
import { describe, expect, it } from "vitest";

import {
  ADMIN_PASSWORD_MAX_LENGTH,
  getAdminPasswordError,
} from "./password-policy";

describe("admin password policy", () => {
  it.each(["111", "11111111111111", "passwordpassword", "qwertyqwertyqwerty"])(
    "rejects a weak password without logging it",
    (password) => {
      expect(getAdminPasswordError(password)).not.toBeNull();
    },
  );

  it("accepts a long password-manager value", () => {
    expect(getAdminPasswordError("K8!rN2@vQ7#pL9$x")).toBeNull();
  });

  it("accepts a memorable long passphrase without composition rules", () => {
    expect(getAdminPasswordError("Ландыши растут у реки 47!")).toBeNull();
  });

  it("rejects an excessively long value", () => {
    expect(
      getAdminPasswordError("x".repeat(ADMIN_PASSWORD_MAX_LENGTH + 1)),
    ).not.toBeNull();
  });

  it("uses a field-scoped Payload validation error", async () => {
    const { enforceAdminPasswordPolicy, enforceAdminPasswordPolicyOnReset } =
      await import("./password-policy");

    expect(() =>
      enforceAdminPasswordPolicy({
        data: { password: "111" },
        req: {
          t: ((key: string) => key) as never,
        },
      } as never),
    ).toThrow(ValidationError);

    expect(() =>
      enforceAdminPasswordPolicyOnReset({
        args: { data: { password: "111" } },
        operation: "resetPassword",
        req: {
          t: ((key: string) => key) as never,
        },
      } as never),
    ).toThrow(ValidationError);
  });
});
