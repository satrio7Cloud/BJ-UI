/**
 * Konstanta global aplikasi.
 */

/**
 * Daftar path halaman admin.
 * Dipakai untuk mendeteksi apakah user sedang berada di area admin
 * (mis. saat menangani 401 Unauthorized di httpClient).
 */
export const ADMIN_PATHS = ["/dashboard", "/invoice", "/vehicles", "/settings", "/create-order"] as const;

export type AdminPath = (typeof ADMIN_PATHS)[number];

/**
 * Cek apakah sebuah pathname termasuk area admin.
 */
export const isAdminPath = (pathname: string): boolean =>
  ADMIN_PATHS.some((path) => pathname.startsWith(path));

export function calculatePickupPrice(distance: number) {
  if (distance <= 5) return 25000;
  if (distance <= 10) return 35000;
  if (distance <= 20) return 45000;

  return null;
}

