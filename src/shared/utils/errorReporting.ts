export type ErrorSource =
  | "react"
  | "window"
  | "unhandledrejection"
  | "api"
  | "chunk";

export interface ErrorReportContext {
  source: ErrorSource;
  referenceId?: string;
  componentStack?: string | null;
  scope?: string;
  method?: string;
  endpoint?: string;
  status?: number;
  metadata?: Record<string, string | number | boolean | undefined>;
}

export interface ErrorReportPayload {
  referenceId: string;
  timestamp: string;
  source: ErrorSource;
  name: string;
  message: string;
  stack?: string;
  componentStack?: string | null;
  route: string;
  buildVersion: string;
  userAgent: string;
  scope?: string;
  method?: string;
  endpoint?: string;
  status?: number;
  metadata?: Record<string, string | number | boolean | undefined>;
}

type CustomErrorReporter = (payload: ErrorReportPayload) => void;

declare global {
  interface Window {
    __BJ_ERROR_REPORTER__?: CustomErrorReporter;
  }
}

const CHUNK_LOAD_ERROR_PATTERN =
  /Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed|ChunkLoadError|error loading dynamically imported module/i;

export function createErrorReferenceId(): string {
  const timePart = Date.now().toString(36).toUpperCase();
  let randomPart = "";

  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    randomPart = crypto.randomUUID().replace(/-/g, "").slice(0, 4).toUpperCase();
  } else {
    randomPart = Math.floor(Math.random() * 0xffff)
      .toString(16)
      .padStart(4, "0")
      .toUpperCase();
  }

  return `ERR-${timePart}-${randomPart}`;
}

export function normalizeError(error: unknown): Error {
  if (error instanceof Error) return error;
  if (typeof error === "string") return new Error(error);
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof (error as { message?: unknown }).message === "string"
  ) {
    return new Error((error as { message: string }).message);
  }
  try {
    return new Error(JSON.stringify(error));
  } catch {
    return new Error(String(error));
  }
}

export function isChunkLoadError(error: unknown): boolean {
  const err = normalizeError(error);
  return (
    err.name === "ChunkLoadError" ||
    CHUNK_LOAD_ERROR_PATTERN.test(err.message) ||
    CHUNK_LOAD_ERROR_PATTERN.test(err.stack ?? "")
  );
}

function getSafeRoute(): string {
  if (typeof window === "undefined") return "/";
  // Jangan sertakan query/hash agar data sensitif di URL tidak ikut terkirim.
  return window.location.pathname || "/";
}

function getBuildVersion(): string {
  return import.meta.env.VITE_APP_BUILD_ID || import.meta.env.MODE || "unknown";
}

function sanitizeEndpoint(endpoint?: string): string | undefined {
  if (!endpoint) return undefined;
  const withoutQuery = endpoint.split("?")[0].split("#")[0];
  return withoutQuery;
}

function dispatchReport(payload: ErrorReportPayload): void {
  // 1. Hook global opsional, mis. untuk menyambungkan Sentry/Bugsnag/Datadog.
  if (
    typeof window !== "undefined" &&
    typeof window.__BJ_ERROR_REPORTER__ === "function"
  ) {
    try {
      window.__BJ_ERROR_REPORTER__(payload);
      return;
    } catch {
      // Abaikan error dari reporter agar tidak menimbulkan error berantai.
    }
  }

  // 2. Endpoint internal/vendor yang dikonfigurasi lewat env.
  const endpoint = import.meta.env.VITE_ERROR_REPORT_URL?.trim();
  if (!endpoint) return;

  const body = JSON.stringify(payload);

  try {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.sendBeacon === "function"
    ) {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon(endpoint, blob)) return;
    }
  } catch {
    // Lanjut ke fallback fetch.
  }

  try {
    void fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      credentials: "omit",
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // Error reporting tidak boleh membuat aplikasi crash.
  }
}

export function reportError(
  error: unknown,
  context: ErrorReportContext
): string {
  const normalized = normalizeError(error);
  const referenceId = context.referenceId || createErrorReferenceId();
  const payload: ErrorReportPayload = {
    referenceId,
    timestamp: new Date().toISOString(),
    source: context.source,
    name: normalized.name,
    message: normalized.message,
    stack: normalized.stack,
    componentStack: context.componentStack ?? undefined,
    route: getSafeRoute(),
    buildVersion: getBuildVersion(),
    userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "unknown",
    scope: context.scope,
    method: context.method,
    endpoint: sanitizeEndpoint(context.endpoint),
    status: context.status,
    metadata: context.metadata,
  };

  if (import.meta.env.DEV) {
    console.error(
      `[${referenceId}] ${context.source} error:`,
      normalized,
      context
    );
  } else {
    dispatchReport(payload);
  }

  return referenceId;
}

export interface GlobalErrorListenerOptions {
  onChunkLoadError?: () => void;
}

/**
 * Menangkap error di luar render React (window error & unhandled rejection).
 * Mengembalikan fungsi cleanup untuk dipakai di useEffect.
 */
export function installGlobalErrorListeners(
  options: GlobalErrorListenerOptions = {}
): () => void {
  if (typeof window === "undefined") return () => undefined;

  const handleError = (event: ErrorEvent): void => {
    const rawError = event.error ?? event.message;
    if (!rawError) return;

    const error = normalizeError(rawError);
    const chunkError = isChunkLoadError(error);

    reportError(error, {
      source: chunkError ? "chunk" : "window",
      metadata: event.filename
        ? { filename: event.filename, lineno: event.lineno, colno: event.colno }
        : undefined,
    });

    if (chunkError) options.onChunkLoadError?.();
  };

  const handleRejection = (event: PromiseRejectionEvent): void => {
    const error = normalizeError(event.reason);
    const chunkError = isChunkLoadError(error);

    reportError(error, {
      source: chunkError ? "chunk" : "unhandledrejection",
    });

    if (chunkError) options.onChunkLoadError?.();
  };

  window.addEventListener("error", handleError);
  window.addEventListener("unhandledrejection", handleRejection);

  return () => {
    window.removeEventListener("error", handleError);
    window.removeEventListener("unhandledrejection", handleRejection);
  };
}
