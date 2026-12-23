# Catatan Sprint Besok — Hardening ErrorBoundary (FE)

Status: **belum dikerjakan**, hanya rencana.

## Konteks
`src/shared/components/ErrorBoundary.tsx` saat ini sudah menjadi baseline yang baik:
- class component dengan `getDerivedStateFromError` + `componentDidCatch`
- dipasang di root `src/App.tsx`
- fallback ramah user + tombol Muat Ulang / Beranda / Coba render ulang
- detail error mentah hanya tampil saat `import.meta.env.DEV`

## Yang perlu ditingkatkan ke standar industri

- [ ] **Error reporting di production**
  - Kirim `error`, `componentStack`, route, versi build, dan konteks user (tanpa data sensitif) ke Sentry / Bugsnag / Datadog / endpoint log internal.
  - Buat helper `reportError(error, errorInfo)` agar provider mudah diganti.
  - `componentDidCatch` saat ini hanya `console.error` di DEV; production belum melaporkan ke mana pun.

- [ ] **Boundary berlapis (granular)**
  - Pasang ErrorBoundary di level layout/route dan widget/halaman kritis memakai prop `fallback`.
  - Tujuan: error di satu bagian tidak menjatuhkan seluruh app (header/nav tetap hidup).

- [ ] **Reset otomatis saat navigasi**
  - Reset state error ketika `location.pathname` berubah (mis. `key={pathname}` atau `resetKeys`), agar user tidak terjebak di fallback saat pindah halaman.

- [ ] **Tangani error di luar render**
  - Tambah listener global `window.addEventListener("error")` dan `unhandledrejection`.
  - Tangani `ChunkLoadError` (deploy baru): tampilkan pesan "versi baru tersedia, muat ulang halaman".
  - Pastikan layer API juga melaporkan error (bukan hanya render error).

- [ ] **Reference ID error**
  - Tampilkan kode/ID error di fallback agar user bisa melaporkan ke support.

- [ ] **Aksesibilitas & navigasi**
  - Fallback: `role="alert"` / `aria-live="assertive"`.
  - Tombol "Beranda" sebaiknya pakai router navigation, bukan full reload `window.location.href`.

- [ ] **Testing**
  - Test komponen yang throw untuk memastikan fallback tampil dan `reportError` terpanggil.
  - Test reset otomatis saat route berubah.

## Acceptance criteria
- Error render di satu section tidak mematikan seluruh aplikasi.
- Error production tercatat di tool monitoring (bukan hanya console).
- ErrorBoundary reset saat pindah route.
- Pesan ke user tetap generik; detail teknis tidak bocor.
- `npm run build` + test lolos.
