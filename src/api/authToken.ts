/**
 * Sesi admin sekarang disimpan di cookie HttpOnly yang diatur backend
 * (tidak dapat dibaca/ditulis oleh JavaScript).
 *
 * File ini hanya menyediakan pembersihan token lama yang sempat tersimpan
 * di localStorage/sessionStorage sebelum migrasi ke cookie.
 */
const LEGACY_TOKEN_KEY = 'adminToken';

function removeFrom(storage: Storage): void {
    try {
        storage.removeItem(LEGACY_TOKEN_KEY);
    } catch {
        // Storage dapat diblokir (mode privat/izin browser); abaikan.
    }
}

/** Menghapus token lama dari kedua storage browser. */
export function clearAdminToken(): void {
    if (typeof window === 'undefined') return;
    removeFrom(localStorage);
    removeFrom(sessionStorage);
}

export const clearLegacyAdminToken = clearAdminToken;
