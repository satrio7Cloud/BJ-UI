import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import OrderTracking from "../OrderTracking";
import { getPublicOrderTracking } from "../../../../api/order";

vi.mock("../../../../api/order", () => ({
  getPublicOrderTracking: vi.fn(),
}));

const mockedGetTracking = vi.mocked(getPublicOrderTracking);

describe("OrderTracking", () => {
  afterEach(() => {
    cleanup();
  });

  it("memuat pelacakan publik dan menandai riwayat terakhir sebagai terbaru", async () => {
    mockedGetTracking.mockResolvedValue({
      status: "success",
      data: {
        order_id: "order-123",
        status: "Processing",
        history: [
          { status: "Pending", created_at: "2026-01-01T08:00:00Z" },
          { status: "Processing", created_at: "2026-01-02T09:30:00Z" },
        ],
      },
    });

    render(<OrderTracking orderId="order-123" token="signed-token" />);

    expect(
      screen.getByText("Memuat rincian pelacakan..."),
    ).toBeTruthy();

    await waitFor(() => {
      expect(screen.getByText("Pelacakan Status Pesanan")).toBeTruthy();
    });

    expect(mockedGetTracking).toHaveBeenCalledWith(
      "order-123",
      "signed-token",
    );
    expect(screen.getByText("Pending")).toBeTruthy();
    expect(screen.getByText("Processing")).toBeTruthy();

    const processingHeading = screen.getByText("Processing");
    const pendingHeading = screen.getByText("Pending");
    expect(processingHeading.className).toContain("text-slate-900");
    expect(pendingHeading.className).toContain("text-slate-700");
  });

  it("menampilkan pesan kosong jika riwayat status belum ada", async () => {
    mockedGetTracking.mockResolvedValue({
      status: "success",
      data: {
        order_id: "order-123",
        status: "Pending",
        history: [],
      },
    });

    render(<OrderTracking orderId="order-123" token="signed-token" />);

    await waitFor(() => {
      expect(
        screen.getByText("Belum ada pembaruan status untuk pesanan ini."),
      ).toBeTruthy();
    });
  });

  it("menampilkan state error jika pelacakan gagal dimuat", async () => {
    mockedGetTracking.mockRejectedValue(new Error("network"));

    render(<OrderTracking orderId="order-123" token="signed-token" />);

    await waitFor(() => {
      expect(screen.getByText("Data Tidak Ditemukan")).toBeTruthy();
    });
    expect(
      screen.getByText("Gagal memuat status pelacakan pesanan."),
    ).toBeTruthy();
  });
});
