import { httpClient } from './httpClient';
import type { InvoiceAPIResponse, InvoiceData, PublicInvoiceData } from '../types';

export type { InvoiceAPIResponse, InvoiceData, PublicInvoiceData };

export const getInvoices = async (page: number = 1, limit: number = 10): Promise<InvoiceAPIResponse> => {
    return httpClient.get<InvoiceAPIResponse>('/invoices', {
        params: { page, limit },
    });
};

export const getInvoiceByOrderId = async (orderId: string): Promise<{ data: PublicInvoiceData; status: string }> => {
    return httpClient.get<{ data: PublicInvoiceData; status: string }>(`/invoices/order/${orderId}`, {
        skipAuth: true,
    });
};

/**
 * Generate invoice untuk sebuah order.
 * Single-call, tanpa fallback try-catch — error dibiarkan propagate ke caller
 * agar penanganan gagal terpusat dan tidak terjadi double-submission.
 */
export const generateInvoiceApi = async (orderId: string): Promise<{ data: PublicInvoiceData; status: string }> => {
    return httpClient.post<{ data: PublicInvoiceData; status: string }>(
        '/invoices/customer',
        { order_id: orderId },
        { idempotencyKey: true, skipAuth: true }
    );
};

/**
 * Sinkronisasi status invoice publik. Hanya menerima orderId (UUID).
 */
export const syncInvoiceStatusApi = async (orderId: string): Promise<{ data: PublicInvoiceData; status: string }> => {
    return httpClient.post<{ data: PublicInvoiceData; status: string }>(
        `/invoices/order/${orderId}/sync`,
        {},
        { skipAuth: true }
    );
};

/**
 * Ambil detail invoice lengkap untuk halaman admin (butuh sesi admin).
 */
export const getAdminInvoiceByOrderId = async (orderId: string): Promise<{ data: InvoiceData; status: string }> => {
    return httpClient.get<{ data: InvoiceData; status: string }>(`/invoices/detail/${orderId}`);
};

/**
 * Sinkronisasi status invoice dari halaman admin (butuh sesi admin).
 */
export const syncInvoiceAdminApi = async (id: string): Promise<{ data: InvoiceData; status: string }> => {
    return httpClient.post<{ data: InvoiceData; status: string }>(
        `/invoices/${id}/sync`,
        {}
    );
};
