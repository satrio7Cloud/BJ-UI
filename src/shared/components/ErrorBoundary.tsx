import React from "react";
import {
  AlertTriangle,
  Home as HomeIcon,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import {
  useInRouterContext,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  createErrorReferenceId,
  isChunkLoadError,
  normalizeError,
  reportError,
} from "../utils/errorReporting";

export interface ErrorFallbackRenderProps {
  error: Error | null;
  referenceId: string | null;
  isChunkError: boolean;
  reset: () => void;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?:
    | React.ReactNode
    | ((props: ErrorFallbackRenderProps) => React.ReactNode);
  /** Reset otomatis saat nilai di array berubah, mis. [location.pathname]. */
  resetKeys?: ReadonlyArray<unknown>;
  /** Label area yang error untuk membantu identifikasi di monitoring. */
  scope?: string;
  onError?: (
    error: Error,
    info: React.ErrorInfo,
    referenceId: string
  ) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  referenceId: string | null;
  isChunkError: boolean;
}

const initialState: ErrorBoundaryState = {
  hasError: false,
  error: null,
  referenceId: null,
  isChunkError: false,
};

function areResetKeysEqual(
  prevKeys?: ReadonlyArray<unknown>,
  nextKeys?: ReadonlyArray<unknown>
): boolean {
  if (prevKeys === nextKeys) return true;
  if (!prevKeys || !nextKeys) return false;
  if (prevKeys.length !== nextKeys.length) return false;
  return prevKeys.every((key, index) => Object.is(key, nextKeys[index]));
}

function RouterHomeButton({ className }: { className: string }) {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      onClick={() => navigate("/")}
      className={className}
    >
      <HomeIcon className="h-4 w-4" />
      Beranda
    </button>
  );
}

function HomeButton({ className }: { className: string }) {
  const inRouter = useInRouterContext();
  if (inRouter) {
    return <RouterHomeButton className={className} />;
  }
  return (
    <a href="/" className={className}>
      <HomeIcon className="h-4 w-4" />
      Beranda
    </a>
  );
}

interface ErrorFallbackProps extends ErrorFallbackRenderProps {
  variant?: "page" | "inline";
  title?: string;
  description?: string;
}

export function ErrorFallback({
  error,
  referenceId,
  isChunkError,
  reset,
  variant = "page",
  title,
  description,
}: ErrorFallbackProps) {
  const resolvedTitle =
    title ??
    (isChunkError ? "Versi Baru Tersedia" : "Terjadi Kesalahan");
  const resolvedDescription =
    description ??
    (isChunkError
      ? "Aplikasi telah diperbarui. Muat ulang halaman untuk mendapatkan versi terbaru."
      : "Maaf, halaman gagal dimuat karena ada gangguan teknis. Silakan muat ulang atau kembali ke beranda.");

  const containerClass =
    variant === "page"
      ? "min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 py-12 transition-colors"
      : "flex min-h-[60vh] items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 py-12 transition-colors";

  const primaryButtonClass =
    "inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950 transition-colors cursor-pointer";
  const secondaryButtonClass =
    "inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer";

  return (
    <div className={containerClass}>
      <div
        role="alert"
        aria-live="assertive"
        className="w-full max-w-md text-center"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 dark:bg-rose-900/30">
          <AlertTriangle className="h-8 w-8 text-rose-600 dark:text-rose-400" />
        </div>

        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {resolvedTitle}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {resolvedDescription}
        </p>

        {referenceId && (
          <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">
            Kode referensi:{" "}
            <code className="font-mono font-semibold text-slate-500 dark:text-slate-400">
              {referenceId}
            </code>
          </p>
        )}

        {import.meta.env.DEV && error?.message && (
          <pre className="mt-4 max-h-32 overflow-auto rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 text-left text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 whitespace-pre-wrap wrap-break-words">
            {error.message}
          </pre>
        )}

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className={primaryButtonClass}
          >
            <RefreshCw className="h-4 w-4" />
            Muat Ulang
          </button>
          {!isChunkError && (
            <HomeButton className={secondaryButtonClass} />
          )}
        </div>

        {!isChunkError && (
          <button
            type="button"
            onClick={reset}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 underline underline-offset-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Coba render ulang tanpa reload
          </button>
        )}
      </div>
    </div>
  );
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = initialState;
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    const normalized = normalizeError(error);
    return {
      hasError: true,
      error: normalized,
      referenceId: createErrorReferenceId(),
      isChunkError: isChunkLoadError(normalized),
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    const referenceId = this.state.referenceId ?? createErrorReferenceId();
    const normalized = normalizeError(error);

    reportError(normalized, {
      source: this.state.isChunkError ? "chunk" : "react",
      referenceId,
      componentStack: errorInfo.componentStack,
      scope: this.props.scope,
    });

    this.props.onError?.(normalized, errorInfo, referenceId);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (
      this.state.hasError &&
      !areResetKeysEqual(prevProps.resetKeys, this.props.resetKeys)
    ) {
      this.handleReset();
    }
  }

  private handleReset = (): void => {
    this.setState(initialState);
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const fallbackProps: ErrorFallbackRenderProps = {
      error: this.state.error,
      referenceId: this.state.referenceId,
      isChunkError: this.state.isChunkError,
      reset: this.handleReset,
    };

    if (typeof this.props.fallback === "function") {
      return this.props.fallback(fallbackProps);
    }

    if (this.props.fallback) {
      return this.props.fallback;
    }

    return <ErrorFallback {...fallbackProps} />;
  }
}

interface RouteErrorBoundaryProps {
  children: React.ReactNode;
  scope?: string;
}

/**
 * ErrorBoundary untuk level layout/route: reset otomatis saat path berubah
 * dan memakai fallback yang tetap menjaga shell layout (mis. sidebar admin).
 */
export function RouteErrorBoundary({
  children,
  scope,
}: RouteErrorBoundaryProps) {
  const location = useLocation();

  return (
    <ErrorBoundary
      resetKeys={[location.pathname]}
      scope={scope}
      fallback={(props) => <ErrorFallback {...props} variant="inline" />}
    >
      {children}
    </ErrorBoundary>
  );
}

export default ErrorBoundary;
