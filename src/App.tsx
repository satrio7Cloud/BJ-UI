import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import ScrollTop from "./shared/components/ScrollToTop";
import { Toaster } from "react-hot-toast";
import AppRoutes from "./router/AppRoutes";
import ErrorBoundary from "./shared/components/ErrorBoundary";
import { installGlobalErrorListeners } from "./shared/utils/errorReporting";

function App() {
  const { pathname } = useLocation();
  const [updateAvailable, setUpdateAvailable] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    return installGlobalErrorListeners({
      onChunkLoadError: () => setUpdateAvailable(true),
    });
  }, []);

  return (
    <>
      <ErrorBoundary resetKeys={[pathname]} scope="app-root">
        <Toaster position="top-center" reverseOrder={false} />
        <AppRoutes />
        <ScrollTop />
      </ErrorBoundary>

      {updateAvailable && (
        <div
          role="alert"
          aria-live="assertive"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 rounded-xl border border-blue-200 dark:border-blue-800 bg-white dark:bg-slate-900 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 shadow-lg"
        >
          <span>Versi baru tersedia. Muat ulang halaman untuk memperbarui.</span>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Muat Ulang
          </button>
        </div>
      )}
    </>
  );
}

export default App;
