const isDev = import.meta.env.DEV;

function resolveRawApiUrl(): string {
    const configured = import.meta.env.VITE_API_BASE_URL;
    if (configured) return configured;
    if (isDev) return 'http://localhost:4000/api/v1';
    throw new Error(
        'VITE_API_BASE_URL belum diset. Definisikan di file .env yang sesuai untuk mode build ini (mis. .env.production).'
    );
}

const rawApiUrl = resolveRawApiUrl();

export const API_BASE_URL = (() => {
    if (
        isDev &&
        typeof window !== 'undefined' &&
        window.location.hostname &&
        window.location.hostname !== 'localhost' &&
        window.location.hostname !== '127.0.0.1'
    ) {
        try {
            const parsed = new URL(rawApiUrl);
            if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') {
                parsed.hostname = window.location.hostname;
                return parsed.toString().replace(/\/$/, '');
            }
        } catch {
            return rawApiUrl.replace(/localhost|127\.0\.0\.1/, window.location.hostname);
        }
    }
    return rawApiUrl;
})();

export const getPublicAppUrl = (): string => {
    const configured = import.meta.env.VITE_PUBLIC_APP_URL;
    if (configured && typeof configured === 'string') {
        return configured.replace(/\/$/, '');
    }
    if (typeof window !== 'undefined' && window.location.origin) {
        return window.location.origin;
    }
    return isDev ? 'http://localhost:5173' : '';
};


export const sanitizeErrorMessage = (message: string): string => {
    if (!message) return 'Terjadi kesalahan pada server.';
    const msg = message.toLowerCase();
    if (
        msg.includes('tcp') ||
        msg.includes('dial') ||
        msg.includes('timeout') ||
        msg.includes('sqlserver') ||
        msg.includes('connection refused')
    ) {
        return 'Layanan database backend sedang tidak dapat dijangkau. Silakan periksa koneksi atau coba beberapa saat lagi.';
    }
    return message;
};
