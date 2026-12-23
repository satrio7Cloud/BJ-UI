declare global {
  interface Window {
    snap?: {
      pay: (
        token: string,
        callbacks: {
          onSuccess?: (result: unknown) => void;
          onPending?: (result: unknown) => void;
          onError?: (result: unknown) => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}

const SNAP_SCRIPT_URL = "https://app.midtrans.com/snap/snap.js";
const SNAP_SCRIPT_SELECTOR = 'script[src*="midtrans.com/snap/snap.js"]';

let snapLoadPromise: Promise<boolean> | null = null;

export function getMidtransClientKey(): string {
  return (import.meta.env.VITE_MIDTRANS_CLIENT_KEY || "").trim();
}

function attachLoadListeners(script: HTMLScriptElement): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.snap) {
      resolve(true);
      return;
    }
    const onLoad = () => resolve(!!window.snap);
    const onError = () => resolve(false);
    script.addEventListener("load", onLoad, { once: true });
    script.addEventListener("error", onError, { once: true });
  });
}

/**
 * Memuat Midtrans Snap sekali saja (singleton) dengan client key dari env.
 * Mengembalikan false jika client key belum dikonfigurasi atau script gagal dimuat.
 */
export function ensureSnapLoaded(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.snap) return Promise.resolve(true);
  if (snapLoadPromise) return snapLoadPromise;

  const existingScript = document.querySelector<HTMLScriptElement>(SNAP_SCRIPT_SELECTOR);
  if (existingScript) {
    snapLoadPromise = attachLoadListeners(existingScript);
    return snapLoadPromise;
  }

  const clientKey = getMidtransClientKey();
  if (!clientKey) {
    if (import.meta.env.DEV) console.warn("[Midtrans] VITE_MIDTRANS_CLIENT_KEY belum dikonfigurasi.");
    return Promise.resolve(false);
  }

  const script = document.createElement("script");
  script.src = SNAP_SCRIPT_URL;
  script.setAttribute("data-client-key", clientKey);
  script.async = true;

  snapLoadPromise = new Promise<boolean>((resolve) => {
    script.onload = () => resolve(!!window.snap);
    script.onerror = () => {
      snapLoadPromise = null;
      script.remove();
      resolve(false);
    };
  });

  document.body.appendChild(script);
  return snapLoadPromise;
}
