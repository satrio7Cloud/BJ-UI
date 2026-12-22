export default function PageLoader() {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center px-4 py-16">
      <div className="flex flex-col items-center gap-3">
        <div
          className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-[#092D4B] dark:border-slate-700 dark:border-t-[#F4B817]"
          role="status"
          aria-label="Memuat halaman"
        />
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Memuat halaman...
        </p>
      </div>
    </div>
  );
}
