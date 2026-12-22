import { httpClient } from './httpClient';
import type {
    AdminUser,
    LoginResponse,
    AdminProfileResponse,
} from '../types';

export type {
    AdminUser,
    LoginResponse,
    AdminProfileResponse,
};

/**
 * Melakukan proses login admin ke endpoint /admins/login.
 * Backend menyimpan JWT di cookie HttpOnly; token tidak dikembalikan di body.
 */
export const loginAdmin = async (
    email: string,
    password: string,
    remember = false
): Promise<LoginResponse> => {
    return httpClient.post<LoginResponse>(
        '/admins/login',
        { email, password, remember },
        { skipAuth: true }
    );
};

/**
 * Melakukan logout admin ke endpoint /admins/logout.
 * Backend me-revoke token dan menghapus cookie sesi.
 */
export const logoutAdmin = async (): Promise<{ message?: string }> => {
    return httpClient.post<{ message?: string }>('/admins/logout', undefined, {
        skipAuth: true,
    });
};

/**
 * Mengambil profil admin yang sedang aktif dari endpoint /admins/me.
 */
export const getAdminProfile = async (options?: {
    skipAuth?: boolean;
}): Promise<AdminProfileResponse> => {
    return httpClient.get<AdminProfileResponse>('/admins/me', {
        retries: 0,
        ...options,
    });
};
