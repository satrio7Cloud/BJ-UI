import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { PublicInvoiceData } from "../../../../types";
import QrisPaymentPage from "../QrisPaymentPage";
import { ApiError } from "../../../../api/apiError";
import {
  generateInvoiceApi,
  getInvoiceByOrderId,
  syncInvoiceStatusApi,
} from "../../../../api/invoice";
import { ensureSnapLoaded } from "../../../../shared/utils/midtrans";

const { toastMock } = vi.hoisted(() => ({
  toastMock: Object.assign(vi.fn(), {
    success: vi.fn(),
    error: vi.fn(),
  }),
}));

vi.mock("react-hot-toast", () => ({ default: toastMock }));

vi.mock("../../../../api/invoice", () => ({
  generateInvoiceApi: vi.fn(),
  getInvoiceByOrderId: vi.fn(),
  syncInvoiceStatusApi: vi.fn(),
}));

vi.mock("../../../../shared/hooks/useCompanyProfile", () => ({
  useCompanyProfile: () => ({
    profile: {
      office_name: "Biro Jasa Uji",
      full_address: "Jl. Uji No. 1",
      phone_number: "08123456789",
      operational_hours: "Senin - Sabtu",
    },
    isLoading: false,
    error: null,
    refetch: vi.fn(),
  }),
}));

vi.mock("../../../../shared/utils/midtrans", () => ({
  ensureSnapLoaded: vi.fn(),
}));

vi.mock("../OrderTracking", () => ({
  default: ({ orderId }: { orderId: string }) => (
    <div>Lacak Pesanan: {orderId}</div>
  ),
}));

const mockedSync = vi.mocked(syncInvoiceStatusApi);
const mockedGetByOrderId = vi.mocked(getInvoiceByOrderId);
const mockedGenerate = vi.mocked(generateInvoiceApi);
const mockedEnsureSnapLoaded = vi.mocked(ensureSnapLoaded);

const baseInvoice: PublicInvoiceData = {
  order_id: "order-123",
  invoice_number: "INV-2026-001",
  issue_date: "2026-01-01T08:00:00Z",
  due_date: "2026-01-03T08:00:00Z",
  payment_status: "PENDING",
  payment_method: null,
  paid_at: null,
  payment_token: "snap-token-123",
  payment_url: null,
  qris_payload: null,
  qris_amount: 160000,
  customer_name: "Budi Santoso",
  customer_phone: "08123456789",
  vehicle_plate: "B 1234 XYZ",
  service_name: "Perpanjangan STNK",
  tax_amount: 100000,
  service_fee: 50000,
  admin_fee: 10000,
  physical_check_fee: 0,
  delivery_fee: 0,
  express_fee: 0,
  total_cost: 160000,
};

function renderPage(orderId = "order-123", token = "signed-token") {
  const query = token ? `?t=${encodeURIComponent(token)}` : "";
  return render(
    <MemoryRouter initialEntries={[`/pay/${orderId}${query}`]}>
      <Routes>
        <Route path="/pay/:orderId" element={<QrisPaymentPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("QrisPaymentPage", () => {
  beforeEach(() => {
    mockedSync.mockReset();
    mockedGetByOrderId.mockReset();
    mockedGenerate.mockReset();
    mockedEnsureSnapLoaded.mockReset();
    window.snap = undefined;
  });

  afterEach(() => {
    cleanup();
    window.snap = undefined;
  });

  it("menampilkan invoice belum lunas dan memanggil Midtrans Snap saat Bayar Sekarang diklik", async () => {
    mockedSync.mockResolvedValue({
      status: "success",
      data: baseInvoice,
    });
    const snapPay = vi.fn();
    window.snap = { pay: snapPay };
    mockedEnsureSnapLoaded.mockResolvedValue(true);

    renderPage();

    await waitFor(() => {
      expect(screen.getByText("INV-2026-001")).toBeTruthy();
    });

    expect(screen.getByText("Biro Jasa Uji")).toBeTruthy();
    expect(screen.getByText("Budi Santoso")).toBeTruthy();
    expect(screen.getByText("Menunggu Pembayaran")).toBeTruthy();
    expect(screen.getByText("Lacak Pesanan: order-123")).toBeTruthy();
    expect(mockedSync).toHaveBeenCalledWith("order-123", "signed-token");

    fireEvent.click(screen.getByRole("button", { name: /Bayar Sekarang/i }));

    await waitFor(() => {
      expect(snapPay).toHaveBeenCalledWith(
        "snap-token-123",
        expect.objectContaining({
          onSuccess: expect.any(Function),
          onPending: expect.any(Function),
        }),
      );
    });
  });

  it("menampilkan status lunas tanpa tombol bayar", async () => {
    mockedSync.mockResolvedValue({
      status: "success",
      data: {
        ...baseInvoice,
        payment_status: "PAID",
        paid_at: "2026-01-02T10:00:00Z",
      },
    });

    renderPage();

    await waitFor(() => {
      expect(screen.getByText("PEMBAYARAN LUNAS")).toBeTruthy();
    });

    expect(screen.queryByRole("button", { name: /Bayar Sekarang/i })).toBeNull();
  });

  it("generate invoice baru jika invoice belum ada", async () => {
    mockedSync.mockResolvedValue({
      status: "success",
      data: null as unknown as PublicInvoiceData,
    });
    mockedGetByOrderId.mockRejectedValue(new Error("not found"));
    mockedGenerate.mockResolvedValue({
      status: "success",
      data: baseInvoice,
    });

    renderPage();

    await waitFor(() => {
      expect(screen.getByText("INV-2026-001")).toBeTruthy();
    });
    expect(mockedGenerate).toHaveBeenCalledWith("order-123", "signed-token");
  });

  it("menampilkan pesan error jika invoice gagal dimuat", async () => {
    mockedSync.mockRejectedValue(new Error("network"));
    mockedGetByOrderId.mockRejectedValue(new Error("network"));

    renderPage();

    await waitFor(() => {
      expect(screen.getByText("Pembayaran Tidak Ditemukan")).toBeTruthy();
    });
    expect(
      screen.getByText("Gagal memuat rincian pembayaran. Silakan coba lagi."),
    ).toBeTruthy();
  });

  it("menampilkan pesan kedaluwarsa jika token link sudah kadaluarsa", async () => {
    mockedSync.mockRejectedValue(
      new ApiError("tautan pembayaran sudah kedaluwarsa", 410),
    );

    renderPage();

    await waitFor(() => {
      expect(
        screen.getByText("Tautan Pembayaran Kedaluwarsa"),
      ).toBeTruthy();
    });
    expect(
      screen.getByText(
        "Tautan pembayaran sudah kedaluwarsa. Silakan hubungi admin untuk mendapatkan tautan baru.",
      ),
    ).toBeTruthy();
    expect(mockedGetByOrderId).not.toHaveBeenCalled();
  });

  it("menampilkan tautan tidak valid dan tidak memanggil API jika token tidak ada", async () => {
    renderPage("order-123", "");

    await waitFor(() => {
      expect(
        screen.getByText("Tautan Pembayaran Tidak Valid"),
      ).toBeTruthy();
    });
    expect(mockedSync).not.toHaveBeenCalled();
    expect(mockedGetByOrderId).not.toHaveBeenCalled();
  });

  it("menampilkan pesan tautan tidak valid jika token ditolak (401)", async () => {
    mockedSync.mockRejectedValue(
      new ApiError("tautan pembayaran tidak valid", 401),
    );

    renderPage();

    await waitFor(() => {
      expect(
        screen.getByText("Tautan Pembayaran Tidak Valid"),
      ).toBeTruthy();
    });
    expect(
      screen.getByText(
        "Tautan pembayaran tidak valid. Silakan hubungi admin untuk mendapatkan tautan baru.",
      ),
    ).toBeTruthy();
  });
});
