import { describe, expect, it } from "vitest";
import { buildPaymentPath, buildPaymentUrl } from "../paymentLink";

describe("paymentLink", () => {
  it("membuat path pembayaran dengan token ter-encode", () => {
    expect(buildPaymentPath("order-123", "abc+/=")).toBe(
      "/pay/order-123?t=abc%2B%2F%3D",
    );
    expect(buildPaymentPath("order-123", "  ")).toBe("/pay/order-123");
    expect(buildPaymentPath("order-123")).toBe("/pay/order-123");
  });

  it("membuat URL pembayaran lengkap dengan token", () => {
    const url = buildPaymentUrl("order-123", "signed-token");
    expect(url.endsWith("/pay/order-123?t=signed-token")).toBe(true);
  });
});
