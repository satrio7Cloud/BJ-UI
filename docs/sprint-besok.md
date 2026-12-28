# Catatan Sprint Besok — Hardening ErrorBoundary (FE)

Status: **selesai dikerjakan** (2026-12-28).

## Konteks
`src/shared/components/ErrorBoundary.tsx` saat ini sudah menjadi baseline yang baik:
- class component dengan `getDerivedStateFromError` + `componentDidCatch`
- dipasang di root `src/App.tsx`
- fallback ramah user + tombol Muat Ulang / Beranda / Coba render ulang
- detail error mentah hanya tampil saat `import.meta.env.DEV`

## Yang perlu ditingkatkan ke standar industri

- [x] **Error reporting di production**
  - Kirim `error`, `componentStack`, route, versi build, dan konteks user (tanpa data sensitif) ke Sentry / Bugsnag / Datadog / endpoint log internal.
  - Buat helper `reportError(error, errorInfo)` agar provider mudah diganti.
  - `componentDidCatch` saat ini hanya `console.error` di DEV; production belum melaporkan ke mana pun.
  - Implementasi: `src/shared/utils/errorReporting.ts` — payload dikirim ke `VITE_ERROR_REPORT_URL` (opsional) atau hook `window.__BJ_ERROR_REPORTER__`; `VITE_APP_BUILD_ID` di-inject dari `vite.config.ts`.

- [x] **Boundary berlapis (granular)**
  - Pasang ErrorBoundary di level layout/route dan widget/halaman kritis memakai prop `fallback`.
  - Tujuan: error di satu bagian tidak menjatuhkan seluruh app (header/nav tetap hidup).
  - Implementasi: `RouteErrorBoundary` di `UserLayout` dan `AdminLayout`; boundary sidebar admin dengan `fallback` statis; prop `fallback` mendukung ReactNode maupun render function.

- [x] **Reset otomatis saat navigasi**
  - Reset state error ketika `location.pathname` berubah (mis. `key={pathname}` atau `resetKeys`), agar user tidak terjebak di fallback saat pindah halaman.
  - Implementasi: prop `resetKeys` pada `ErrorBoundary`; dipakai di root `App` dan `RouteErrorBoundary`.

- [x] **Tangani error di luar render**
  - Tambah listener global `window.addEventListener("error")` dan `unhandledrejection`.
  - Tangani `ChunkLoadError` (deploy baru): tampilkan pesan "versi baru tersedia, muat ulang halaman".
  - Pastikan layer API juga melaporkan error (bukan hanya render error).
  - Implementasi: `installGlobalErrorListeners` dipanggil di `App.tsx`; banner "Versi baru tersedia" + fallback khusus ChunkLoadError; `HttpClient` melaporkan error 5xx dan network error.

- [x] **Reference ID error**
  - Tampilkan kode/ID error di fallback agar user bisa melaporkan ke support.
  - Implementasi: format `ERR-<waktu>-<acak>`, tampil di fallback dan diteruskan ke reporter.

- [x] **Aksesibilitas & navigasi**
  - Fallback: `role="alert"` / `aria-live="assertive"`.
  - Tombol "Beranda" sebaiknya pakai router navigation, bukan full reload `window.location.href`.
  - Implementasi: `ErrorFallback` memakai `role="alert"` + `aria-live="assertive"`; tombol Beranda memakai `useNavigate` saat berada di dalam router.

- [x] **Testing**
  - Test komponen yang throw untuk memastikan fallback tampil dan `reportError` terpanggil.
  - Test reset otomatis saat route berubah.
  - Implementasi: Vitest + jsdom + Testing Library; `npm test` (8 test lolos).

## Acceptance criteria
- Error render di satu section tidak mematikan seluruh aplikasi.
- Error production tercatat di tool monitoring (bukan hanya console).
- ErrorBoundary reset saat pindah route.
- Pesan ke user tetap generik; detail teknis tidak bocor.
- `npm run build` + test lolos.
