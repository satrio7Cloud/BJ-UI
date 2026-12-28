import { describe, expect, it, vi } from "vitest";
import {
  createPaymentLinkToken,
  generateInvoiceApi,
  getAdminInvoiceByOrderId,
  getInvoiceByOrderId,
  getInvoices,
  syncInvoiceAdminApi,
  syncInvoiceStatusApi,
} from "../invoice";
import { httpClient } from "../httpClient";

describe("api/invoice", () => {
  it("mengambil daftar invoice admin dengan pagination", async () => {
    const getSpy = vi.spyOn(httpClient, "get").mockResolvedValue({
      status: "success",
      data: [],
      meta: { page: 2, limit: 5, total: 0 },
    });

    await getInvoices(2, 5);

    expect(getSpy).toHaveBeenCalledWith("/invoices", {
      params: { page: 2, limit: 5 },
    });
  });

  it("mengambil invoice publik berdasarkan orderId tanpa auth dan menyertakan token", async () => {
    const getSpy = vi.spyOn(httpClient, "get").mockResolvedValue({
      status: "success",
      data: {},
    });

    await getInvoiceByOrderId("order-123", "signed-token");

    expect(getSpy).toHaveBeenCalledWith("/invoices/order/order-123", {
      skipAuth: true,
      params: { t: "signed-token" },
    });
  });

  it("generate invoice publik memakai idempotency key, tanpa auth, dan token akses", async () => {
    const postSpy = vi.spyOn(httpClient, "post").mockResolvedValue({
      status: "success",
      data: {},
    });

    await generateInvoiceApi("order-123", "signed-token");

    expect(postSpy).toHaveBeenCalledWith(
      "/invoices/customer",
      { order_id: "order-123" },
      { idempotencyKey: true, skipAuth: true, params: { t: "signed-token" } },
    );
  });

  it("sinkronisasi status invoice publik tanpa auth dan menyertakan token", async () => {
    const postSpy = vi.spyOn(httpClient, "post").mockResolvedValue({
      status: "success",
      data: {},
    });

    await syncInvoiceStatusApi("order-123", "signed-token");

    expect(postSpy).toHaveBeenCalledWith(
      "/invoices/order/order-123/sync",
      {},
      { skipAuth: true, params: { t: "signed-token" } },
    );
  });

  it("membuat token link pembayaran lewat endpoint admin terproteksi", async () => {
    const postSpy = vi.spyOn(httpClient, "post").mockResolvedValue({
      status: "success",
      data: { token: "fresh-token", expires_at: "2027-01-01T00:00:00Z" },
    });

    await createPaymentLinkToken("order-123");

    expect(postSpy).toHaveBeenCalledWith("/invoices/link/order-123", {});
    expect(postSpy.mock.calls[0][2]).toBeUndefined();
  });

  it("detail dan sync invoice admin memakai sesi admin (tanpa skipAuth)", async () => {
    const getSpy = vi.spyOn(httpClient, "get").mockResolvedValue({
      status: "success",
      data: {},
    });
    const postSpy = vi.spyOn(httpClient, "post").mockResolvedValue({
      status: "success",
      data: {},
    });

    await getAdminInvoiceByOrderId("order-123");
    await syncInvoiceAdminApi("invoice-456");

    expect(getSpy).toHaveBeenCalledWith("/invoices/detail/order-123");
    expect(getSpy.mock.calls[0][1]).toBeUndefined();
    expect(postSpy).toHaveBeenCalledWith("/invoices/invoice-456/sync", {});
    expect(postSpy.mock.calls[0][2]).toBeUndefined();
  });
});
