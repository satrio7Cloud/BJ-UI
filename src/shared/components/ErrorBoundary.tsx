import React from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
  /** Fallback kustom opsional */
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * ErrorBoundary global — mencegah layar blank putih saat terjadi error runtime
 * pada komponen anak. Menampilkan UI pemulihan yang ramah pengguna.
 */
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    // Log ke console untuk kebutuhan debugging; bisa diganti ke layanan monitoring.
    console.error("[ErrorBoundary] Terjadi error pada komponen:", error, errorInfo);
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  private handleGoHome = (): void => {
    window.location.href = "/";
  };

  private handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    if (this.props.fallback) {
      return this.props.fallback;
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 py-12 transition-colors">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 dark:bg-rose-900/30">
            <AlertTriangle className="h-8 w-8 text-rose-600 dark:text-rose-400" />
          </div>

          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Terjadi Kesalahan
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Maaf, halaman gagal dimuat karena ada gangguan teknis. Silakan muat ulang
            atau kembali ke beranda.
          </p>

          {this.state.error?.message && (
            <pre className="mt-4 max-h-32 overflow-auto rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 text-left text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 whitespace-pre-wrap break-words">
              {this.state.error.message}
            </pre>
          )}

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950 transition-colors cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" />
              Muat Ulang
            </button>
            <button
              type="button"
              onClick={this.handleGoHome}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Home className="h-4 w-4" />
              Beranda
            </button>
          </div>

          <button
            type="button"
            onClick={this.handleReset}
            className="mt-4 text-xs font-medium text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 underline underline-offset-2 transition-colors cursor-pointer"
          >
            Coba render ulang tanpa reload
          </button>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
