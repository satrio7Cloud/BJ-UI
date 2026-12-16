
const TOKEN_KEY = 'adminToken';

const warnedOperations = new Set<string>();

function warnOnce(operation: string, error: unknown): void {
    if (!import.meta.env.DEV || warnedOperations.has(operation)) return;
    warnedOperations.add(operation);
    console.warn(`[authToken] ${operation} gagal:`, error);
}

export function getAdminToken(): string | null {
    try {
        return localStorage.getItem(TOKEN_KEY);
    } catch (error) {
        warnOnce('getAdminToken', error);
        return null;
    }
}

export function setAdminToken(token: string): boolean {
    try {
        localStorage.setItem(TOKEN_KEY, token);
        return true;
    } catch (error) {
        warnOnce('setAdminToken', error);
        return false;
    }
}

export function clearAdminToken(): void {
    try {
        localStorage.removeItem(TOKEN_KEY);
    } catch (error) {
        warnOnce('clearAdminToken', error);
    }
}

export function hasAdminToken(): boolean {
    return !!getAdminToken();
}
