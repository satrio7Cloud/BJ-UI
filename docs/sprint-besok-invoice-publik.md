# Catatan Sprint Besok — Hardening Endpoint Invoice Publik (`/pay/:orderId`)

Status: **selesai dikerjakan** (2026-12-28), termasuk P2 signed expiring token.
Scope utama: **BE (`bj-be/internal/domain/invoice`, `bj-be/middleware`)**, dengan penyesuaian kecil di FE (`BJ-UI`) jika bentuk response/route berubah.

## Konteks hasil audit

- FE route `/pay/:orderId` (`src/router/AppRoutes.tsx:32` → `src/features/user/invoice/QrisPaymentPage.tsx`) sengaja publik tanpa auth agar customer bisa membayar.
- Endpoint publik yang dipakai (`skipAuth: true` di FE):
  - `GET /api/v1/invoices/order/:orderId`
  - `POST /api/v1/invoices/:orderId/sync` (FE mengirim `orderId`, BE menerima orderId / invoice number / invoice ID)
  - `POST /api/v1/invoices/customer` (generate invoice / Snap token)
- **IDOR via tebak ID: praktis aman.** `orderId` = UUID v4 (`uuid.New().String()`, 122-bit acak), query repository pakai parameter binding (`?`), error DB di-mask menjadi `"invoice tidak ditemukan"`.
- Risiko yang tersisa adalah **kebocoran data lewat link (bearer link) & penyalahgunaan endpoint publik**, bukan enumerasi ID.

## Checklist perbaikan (urut prioritas)

### P0 — Minimize PII di response publik
- [x] Pisahkan DTO response **publik** vs **admin/internal** di `internal/domain/invoice/dto/invoice_dto.go` (jangan ubah DTO yang dipakai halaman admin invoice).
- [x] Hapus `customer_email` dari response publik (tidak dipakai FE).
- [x] `customer_phone`: mask atau hapus dari response publik. FE memakainya di `QrisPaymentPage.tsx:213` untuk tombol kirim bukti via WhatsApp — sesuaikan UI (hapus tombol / tampilkan versi mask).
- [x] Field yang memang dibutuhkan untuk pembayaran tetap ada: `payment_token`, `payment_url`, `qris_payload`, nominal, nama, plat, service, status.
- [x] Pastikan field yang tidak perlu (mis. `invoice_id` internal) tidak diekspos ke publik bila tidak dipakai FE.

### P0 — Batasi sync publik hanya by `orderId` UUID
- [x] Di `SyncInvoiceStatus` (`internal/domain/invoice/usecase/invoice_usecase.go`), untuk route publik **jangan** fallback ke `GetByInvoiceNumber` / `GetByID`.
  - Alasan: invoice number formatnya `INV-YYYYMMDD-<8 hex pertama UUID order>` → entropi 32-bit, lebih lemah dari UUID penuh; kalau nomor invoice bocor, endpoint publik membuka detail lengkap + `order_id` asli.
- [x] Route publik cukup `GET/POST /invoices/order/:orderId/sync` (UUID), atau hapus route publik `/invoices/:id/sync` (`internal/domain/invoice/routes/invoice_routes.go`).
- [x] Endpoint admin yang terproteksi tetap boleh mendukung lookup by invoice number / invoice ID.
- [x] Sinkronkan FE `src/api/invoice.ts` (`syncInvoiceStatusApi`) jika path berubah.

### P0/P1 — GET publik jangan selalu memanggil Midtrans
- [x] `GetInvoiceByOrderID` saat ini otomatis memanggil `syncMidtransStatus` (CheckTransaction) setiap request untuk invoice belum PAID → amplifikasi outbound call dari endpoint publik.
- [x] Tambah cooldown/cache sync per invoice (mis. Redis key `invoice:sync:{id}` TTL 15–30 detik), **atau** jadikan GET read-only dan andalkan webhook Midtrans + tombol "Cek Status" (POST sync).
- [x] Hindari update DB di jalur GET publik bila memungkinkan.

### P1 — Rate limit khusus endpoint pembayaran publik
- [x] Di `middleware/limiter.go`, tambah rule khusus (saat ini global `apiRateLimitMax = 300/menit/IP`, dipakai bersama semua endpoint).
- [x] Target endpoint: `/api/v1/invoices/order/...`, `/api/v1/invoices/:id/sync` (jika masih publik), `/api/v1/invoices/customer`.
- [x] Saran batas: 20–30 request/menit/IP (atau per `orderId`), tetap pakai Redis + fallback lokal.

### P1 — Validasi `GenerateInvoice` publik
- [x] Hanya izinkan generate untuk order yang valid dan belum `PAID` / dibatalkan; nominal > 0.
- [x] Idempotensi yang sudah ada dipertahankan (jika `PaymentToken` sudah ada → return existing).
- [x] Pastikan order tidak valid / tidak ditemukan mengembalikan error yang aman (tanpa bocor detail internal).

### P2 — Signed expiring token link pembayaran publik
- [x] Token HMAC-SHA256 (`v1.<payload>.<signature>`) berisi `sub` (order ID) dan `exp`, secret dari `PAYMENT_TOKEN_SECRET` (fallback `JWT_SECRET`), TTL default 168 jam (`PAYMENT_LINK_TTL_HOURS`).
- [x] Token dikembalikan saat create order customer/admin (`data.payment_access_token`, `payment_access_expires_at`) dan bisa dibuat ulang lewat endpoint admin terproteksi `POST /api/v1/invoices/link/:orderId`.
- [x] Endpoint publik pembayaran (`GET /invoices/order/:orderId`, `POST /invoices/order/:orderId/sync`, `POST /invoices/customer`, `POST /invoices`) dan tracking (`GET /orders/track/:orderId`) mewajibkan token valid via query `?t=` atau header `X-Payment-Token`; token invalid 401, kadaluarsa 410.
- [x] FE menyimpan token dari create order/endpoint admin, menambahkan `?t=...` pada semua link `/pay/:orderId` (WA, navigasi checkout, struk admin, tracking publik), dan menampilkan pesan tautan tidak valid/kedaluwarsa di halaman pembayaran.

## Implementasi (2026-12-28)

- BE: `PublicInvoiceResponse` (`internal/domain/invoice/dto/invoice_dto.go`) terpisah dari `InvoiceDetailResponse`; `customer_email` dan `invoice_id` dihapus, `customer_phone` dimask (`0812****7890`).
- BE: route publik `GET /invoices/order/:orderId` kini read-only tanpa panggilan Midtrans; `GET/POST /invoices/order/:orderId/sync` hanya lookup by UUID orderId dengan cooldown 20 detik (Redis `invoice:sync:<id>` + fallback lokal); route publik `/:id/sync` dihapus.
- BE: route admin terproteksi `GET /invoices/detail/:orderId` dan `POST /invoices/:id/sync` tetap mendukung DTO lengkap dan lookup by invoice number/ID/order ID.
- BE: `GenerateInvoice` memvalidasi orderId UUID, status order (menolak Cancelled/Rejected/Completed), nominal > 0, dan tetap idempoten untuk invoice PAID/bertoken.
- BE: rate limit khusus endpoint pembayaran publik 25 req/menit/IP (`middleware/limiter.go`).
- FE: tipe `PublicInvoiceData`, `syncInvoiceStatusApi` diarahkan ke `/invoices/order/:orderId/sync`; tombol kirim bukti WA yang memakai nomor mentah dihapus/disesuaikan (QrisPaymentPage, CheckoutPaymentStep); admin memakai `getAdminInvoiceByOrderId` dan `syncInvoiceAdminApi`.
- Test: unit test masking/DTO publik, klasifikasi rate limit, dan status order; `go test ./...`, `npm test`, `npm run build` lolos.

## Dampak ke FE (`BJ-UI`)

- Tidak ada celah IDOR di FE selama BE tidak membocorkan data untuk UUID/invoice tidak valid.
- Penyesuaian FE hanya jika BE mengubah kontrak:
  - `src/types/invoice.ts` — sesuaikan tipe `InvoiceData` bila field dihapus.
  - `QrisPaymentPage.tsx` — tombol kirim bukti WA yang memakai `customer_phone` (`:213`), dan path sync di `src/api/invoice.ts`.
- `customer_email` tidak dipakai di `QrisPaymentPage.tsx`.

## Acceptance criteria

- Response publik tidak lagi mengembalikan email dan nomor HP mentah (minimal di-mask / dihapus).
- Endpoint sync publik tidak bisa dipakai untuk lookup by invoice number / invoice ID.
- Repeated GET ke invoice belum PAID tidak memicu outbound call Midtrans setiap request (ada cooldown/cache).
- Endpoint invoice publik punya rate limit tersendiri yang lebih ketat dari global 300/menit.
- Generate invoice publik menolak order tidak valid / sudah lunas / dibatalkan.
- `go test ./...` (BE) dan `npm run build` (FE) lolos.
- Tidak ada data sensitif mentah yang tampil di UI publik atau log production.

## Lokasi file terkait

- BE:
  - `bj-be/internal/domain/invoice/dto/invoice_dto.go`
  - `bj-be/internal/domain/invoice/usecase/invoice_usecase.go` (`GenerateInvoice`, `GetInvoiceByOrderID`, `SyncInvoiceStatus`, `syncMidtransStatus`)
  - `bj-be/internal/domain/invoice/handler/invoice_handler.go`
  - `bj-be/internal/domain/invoice/routes/invoice_routes.go`
  - `bj-be/internal/domain/order/usecase/order_usecase.go` (pembuatan UUID order)
  - `bj-be/middleware/limiter.go`
- FE:
  - `src/router/AppRoutes.tsx:32`
  - `src/features/user/invoice/QrisPaymentPage.tsx`
  - `src/api/invoice.ts`
  - `src/types/invoice.ts`
