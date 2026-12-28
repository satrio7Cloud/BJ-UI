import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ApiService } from "../../../../../types";
import type { PublicInvoiceData } from "../../../../../types";
import CheckoutPaymentStep from "../CheckoutPaymentStep";
import type { CheckoutData, CheckoutFormData } from "../../types";
import {
  getInvoiceByOrderId,
  syncInvoiceStatusApi,
} from "../../../../../api/invoice";
import { ensureSnapLoaded } from "../../../../../shared/utils/midtrans";

const { toastMock } = vi.hoisted(() => ({
  toastMock: Object.assign(vi.fn(), {
    success: vi.fn(),
    error: vi.fn(),
  }),
}));

vi.mock("react-hot-toast", () => ({ default: toastMock }));

vi.mock("../../../../../api/invoice", () => ({
  syncInvoiceStatusApi: vi.fn(),
  getInvoiceByOrderId: vi.fn(),
  generateInvoiceApi: vi.fn(),
}));

vi.mock("../../../../../shared/utils/midtrans", () => ({
  ensureSnapLoaded: vi.fn(),
}));

const mockedSync = vi.mocked(syncInvoiceStatusApi);
const mockedGetByOrderId = vi.mocked(getInvoiceByOrderId);
const mockedEnsureSnapLoaded = vi.mocked(ensureSnapLoaded);

const service: ApiService = {
  id: "svc-1",
  service_name: "Perpanjangan STNK",
  category: "STNK",
  service_fee: 150000,
  express_fee: 50000,
  admin_fee: 10000,
  swdkllj_fee: 0,
  physical_check_fee: 0,
  description: "Perpanjangan STNK tahunan",
  created_at: "2026-01-01T00:00:00Z",
};

const checkoutData: CheckoutData = {
  service,
  pkg: "reguler",
  price: 150000,
};

const formData: CheckoutFormData = {
  fullname: "Budi Santoso",
  email: "budi@example.com",
  phone_number: "08123456789",
  address: "Jl. Uji No. 1",
  postal_code: "12345",
  nik: "3201010101010001",
  model_id: "model-1",
  plate_number: "B 1234 XYZ",
  year: "2020",
  shipping_scenario: "A",
  pickup_method: "WALK_IN",
  pickup_courier: "",
  pickup_address: "",
  return_method: "WALK_IN",
  return_address: "",
  customer_tracking_number: "",
  is_name_transfer_required: false,
  notes: "",
  samsat_origin: "",
  samsat_destination: "",
};

const invoice: PublicInvoiceData = {
  order_id: "order-123",
  invoice_number: "INV-CHECKOUT-001",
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
  tax_amount: 0,
  service_fee: 150000,
  admin_fee: 10000,
  physical_check_fee: 0,
  delivery_fee: 0,
  express_fee: 0,
  total_cost: 160000,
};

function renderStep(overrides?: {
  initialInvoice?: PublicInvoiceData | null;
  onFinish?: () => void;
  paymentAccessToken?: string;
}) {
  return render(
    <MemoryRouter>
      <CheckoutPaymentStep
        orderId="order-123"
        paymentAccessToken={overrides?.paymentAccessToken ?? "signed-token"}
        initialInvoice={overrides?.initialInvoice ?? invoice}
        checkoutData={checkoutData}
        formData={formData}
        deliveryFee={0}
        totalDisplayPrice={160000}
        onFinish={overrides?.onFinish}
      />
    </MemoryRouter>,
  );
}

describe("CheckoutPaymentStep", () => {
  beforeEach(() => {
    mockedSync.mockReset();
    mockedGetByOrderId.mockReset();
    mockedEnsureSnapLoaded.mockReset();
    window.snap = undefined;
  });

  afterEach(() => {
    cleanup();
    window.snap = undefined;
  });

  it("menampilkan tagihan belum lunas dan memicu Snap saat tombol Bayar Sekarang diklik", async () => {
    const snapPay = vi.fn();
    window.snap = { pay: snapPay };
    mockedEnsureSnapLoaded.mockResolvedValue(true);

    renderStep();

    expect(screen.getByText("INV-CHECKOUT-001")).toBeTruthy();
    expect(screen.getByText("Menunggu Pembayaran")).toBeTruthy();
    expect(screen.getAllByText(/Rp 160\.000/).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: /Bayar Sekarang/i }));

    await waitFor(() => {
      expect(snapPay).toHaveBeenCalledWith(
        "snap-token-123",
        expect.objectContaining({
          onSuccess: expect.any(Function),
          onPending: expect.any(Function),
          onError: expect.any(Function),
        }),
      );
    });
  });

  it("menampilkan status lunas, tautan struk, dan tombol selesai", async () => {
    const onFinish = vi.fn();

    renderStep({
      initialInvoice: {
        ...invoice,
        payment_status: "PAID",
      },
      onFinish,
    });

    expect(screen.getByText("PEMBAYARAN BERHASIL")).toBeTruthy();
    expect(screen.getByText("Pembayaran Berhasil Diterima!")).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Bayar Sekarang/i })).toBeNull();

    const receiptLink = screen.getByRole("link", {
      name: /Kirim Bukti Pembayaran ke WhatsApp Saya/i,
    });
    expect(receiptLink.getAttribute("href")).toContain("t%3Dsigned-token");

    fireEvent.click(screen.getByRole("button", { name: "Selesai" }));
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  it("memuat invoice dari API jika initialInvoice tidak diberikan", async () => {
    mockedSync.mockResolvedValue({
      status: "success",
      data: invoice,
    });

    render(
      <MemoryRouter>
        <CheckoutPaymentStep
          orderId="order-123"
          paymentAccessToken="signed-token"
          initialInvoice={null}
          checkoutData={checkoutData}
          formData={formData}
          deliveryFee={0}
          totalDisplayPrice={160000}
        />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(mockedSync).toHaveBeenCalledWith("order-123", "signed-token");
    });
    expect(screen.getByText("INV-CHECKOUT-001")).toBeTruthy();
  });
});
