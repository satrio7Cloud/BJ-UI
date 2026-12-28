import type { ReactNode } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Link, MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ErrorBoundary, { RouteErrorBoundary } from "../ErrorBoundary";
import { reportError } from "../../utils/errorReporting";

vi.mock("../../utils/errorReporting", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("../../utils/errorReporting")>();
  return {
    ...actual,
    reportError: vi.fn(() => "ERR-TEST"),
  };
});

function Thrower({ shouldThrow = true }: { shouldThrow?: boolean }) {
  if (shouldThrow) {
    throw new Error("boom test");
  }
  return <div>Konten aman</div>;
}

function ChunkThrower(): ReactNode {
  throw new Error(
    "Failed to fetch dynamically imported module: /assets/Home-abc123.js"
  );
}

describe("ErrorBoundary", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  afterEach(() => {
    cleanup();
  });

  it("menampilkan fallback, kode referensi, dan melaporkan error saat komponen throw", () => {
    render(
      <MemoryRouter>
        <ErrorBoundary scope="test-scope">
          <Thrower />
        </ErrorBoundary>
      </MemoryRouter>
    );

    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("Terjadi Kesalahan")).toBeTruthy();
    expect(screen.getByText(/Kode referensi:/)).toBeTruthy();

    expect(reportError).toHaveBeenCalledTimes(1);
    const [errorArg, context] = vi.mocked(reportError).mock.calls[0];
    expect((errorArg as Error).message).toBe("boom test");
    expect(context).toMatchObject({
      source: "react",
      scope: "test-scope",
    });
    expect(context.referenceId).toMatch(/^ERR-/);
  });

  it("menampilkan fallback khusus saat ChunkLoadError", () => {
    render(
      <MemoryRouter>
        <ErrorBoundary>
          <ChunkThrower />
        </ErrorBoundary>
      </MemoryRouter>
    );

    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("Versi Baru Tersedia")).toBeTruthy();
    expect(
      screen.getByText(/Muat ulang halaman untuk mendapatkan versi terbaru/)
    ).toBeTruthy();
    expect(screen.queryByText(/Coba render ulang/)).toBeNull();

    expect(reportError).toHaveBeenCalledWith(
      expect.any(Error),
      expect.objectContaining({ source: "chunk" })
    );
  });

  it("reset otomatis saat route berubah", async () => {
    render(
      <MemoryRouter initialEntries={["/boom"]}>
        <nav>
          <Link to="/ok">Ke OK</Link>
        </nav>
        <RouteErrorBoundary scope="route-test">
          <Routes>
            <Route path="/boom" element={<Thrower />} />
            <Route path="/ok" element={<div>Konten aman</div>} />
          </Routes>
        </RouteErrorBoundary>
      </MemoryRouter>
    );

    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("Terjadi Kesalahan")).toBeTruthy();

    fireEvent.click(screen.getByRole("link", { name: "Ke OK" }));

    await waitFor(() => {
      expect(screen.getByText("Konten aman")).toBeTruthy();
    });
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("mendukung custom fallback berupa ReactNode", () => {
    render(
      <MemoryRouter>
        <ErrorBoundary fallback={<div>Fallback khusus</div>}>
          <Thrower />
        </ErrorBoundary>
      </MemoryRouter>
    );

    expect(screen.getByText("Fallback khusus")).toBeTruthy();
  });

  it("mendukung custom fallback berupa render function", () => {
    render(
      <MemoryRouter>
        <ErrorBoundary
          fallback={({ referenceId }) => (
            <div>Referensi: {referenceId}</div>
          )}
        >
          <Thrower />
        </ErrorBoundary>
      </MemoryRouter>
    );

    expect(screen.getByText(/Referensi: ERR-/)).toBeTruthy();
  });
});
