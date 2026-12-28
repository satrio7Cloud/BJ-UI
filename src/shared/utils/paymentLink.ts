import { getPublicAppUrl } from "../../api/config";

/**
 * Path halaman pembayaran publik. Token akses bertanda tangan (HMAC) wajib
 * disertakan agar link dapat dibuka sampai masa berlakunya habis.
 */
export const buildPaymentPath = (
  orderId: string,
  token?: string | null,
): string => {
  const basePath = `/pay/${encodeURIComponent(orderId)}`;
  const cleanToken = token?.trim();
  if (!cleanToken) return basePath;
  return `${basePath}?t=${encodeURIComponent(cleanToken)}`;
};

export const buildPaymentUrl = (
  orderId: string,
  token?: string | null,
): string => {
  return `${getPublicAppUrl()}${buildPaymentPath(orderId, token)}`;
};
