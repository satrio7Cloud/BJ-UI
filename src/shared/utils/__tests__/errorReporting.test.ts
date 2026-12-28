import { describe, expect, it } from "vitest";
import {
  createErrorReferenceId,
  isChunkLoadError,
  normalizeError,
} from "../errorReporting";

describe("errorReporting", () => {
  it("membuat kode referensi dengan format ERR-...", () => {
    const id = createErrorReferenceId();
    expect(id).toMatch(/^ERR-[A-Z0-9]+-[A-Z0-9]{4}$/);
    expect(createErrorReferenceId()).not.toBe(id);
  });

  it("mendeteksi ChunkLoadError dari nama atau pesan error", () => {
    expect(
      isChunkLoadError(new Error("Failed to fetch dynamically imported module"))
    ).toBe(true);
    expect(
      isChunkLoadError(new Error("Loading chunk 123 failed."))
    ).toBe(true);
    expect(isChunkLoadError(new Error("Error biasa"))).toBe(false);
  });

  it("menormalisasi nilai error yang bukan Error", () => {
    expect(normalizeError("pesan error").message).toBe("pesan error");
    expect(normalizeError({ message: "dari objek" }).message).toBe("dari objek");
    expect(normalizeError(null).message).toBe("null");
  });
});
