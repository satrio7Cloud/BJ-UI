import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import type { PlateNumberInputState, PlatePart, PlateParts } from "../types";

/**
 * Mengelola input nomor polisi terpisah (wilayah - nomor - seri) beserta
 * auto-focus dan validasi kelengkapan real-time.
 */
export function usePlateNumberInput(): PlateNumberInputState {
  const [parts, setParts] = useState<PlateParts>({ p1: "", p2: "", p3: "" });

  const p1Ref = useRef<HTMLInputElement>(null);
  const p2Ref = useRef<HTMLInputElement>(null);
  const p3Ref = useRef<HTMLInputElement>(null);

  const isComplete = useMemo(() => {
    if (!parts.p1 && !parts.p2 && !parts.p3) return null;
    return (
      parts.p1.trim().length >= 1 &&
      parts.p2.trim().length >= 1 &&
      parts.p3.trim().length >= 1
    );
  }, [parts]);

  const plateNumber = useMemo(
    () => [parts.p1, parts.p2, parts.p3].filter(Boolean).join(" "),
    [parts],
  );

  const handlePartChange = (part: PlatePart, value: string) => {
    let cleanValue = "";
    if (part === "p1") {
      cleanValue = value
        .replace(/[^A-Za-z]/g, "")
        .toUpperCase()
        .slice(0, 2);
    } else if (part === "p2") {
      cleanValue = value.replace(/[^0-9]/g, "").slice(0, 4);
    } else {
      cleanValue = value
        .replace(/[^A-Za-z]/g, "")
        .toUpperCase()
        .slice(0, 3);
    }

    setParts((prev) => ({ ...prev, [part]: cleanValue }));

    // Auto-focus ke kotak berikutnya jika karakter maksimal tercapai
    if (part === "p1" && cleanValue.length === 2) {
      p2Ref.current?.focus();
    } else if (part === "p2" && cleanValue.length === 4) {
      p3Ref.current?.focus();
    }
  };

  const handleKeyDown = (part: PlatePart, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace") {
      if (part === "p3" && !parts.p3) {
        p2Ref.current?.focus();
      } else if (part === "p2" && !parts.p2) {
        p1Ref.current?.focus();
      }
    } else if (event.key === " ") {
      // Tekan spasi untuk langsung pindah ke kotak berikutnya
      event.preventDefault();
      if (part === "p1" && parts.p1) {
        p2Ref.current?.focus();
      } else if (part === "p2" && parts.p2) {
        p3Ref.current?.focus();
      }
    }
  };

  return {
    parts,
    p1Ref,
    p2Ref,
    p3Ref,
    isComplete,
    plateNumber,
    handlePartChange,
    handleKeyDown,
  };
}
