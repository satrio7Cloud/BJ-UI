import { httpClient } from './httpClient';
import type {
    OrderStatusHistory,
    OrderActivity,
    OrderDocument,
    CreateOrderRequest,
    CreateOrderAdminRequest,
    CreateOrderKTLRequest,
    OrderKTLResponse,
} from '../types';

export type {
    OrderStatusHistory,
    OrderActivity,
    OrderDocument,
    CreateOrderRequest,
    CreateOrderAdminRequest,
    CreateOrderKTLRequest,
    OrderKTLResponse,
};

export const getOrderActivity = async (orderId: string): Promise<{ data: OrderActivity; status: string }> => {
    return httpClient.get<{ data: OrderActivity; status: string }>(`/orders/${orderId}`);
};

export const getPublicOrderTracking = async (
    orderId: string,
    token?: string,
): Promise<{ data: OrderActivity; status: string }> => {
    return httpClient.get<{ data: OrderActivity; status: string }>(`/orders/track/${orderId}`, {
        skipAuth: true,
        ...(token ? { params: { t: token } } : {}),
    });
};

export const updateOrderStatus = async (
    orderId: string,
    payload: { status: string; notes?: string }
): Promise<{ data: unknown; status: string }> => {
    return httpClient.patch<{ data: unknown; status: string }>(`/orders/${orderId}/status`, payload);
};

export const getOrderDocuments = async (orderId: string): Promise<OrderDocument[]> => {
    try {
        const listData = await httpClient.get<{ data: OrderDocument[] }>(`/documents/order/${orderId}`);
        const docs: OrderDocument[] = listData.data || [];

        // Backend sudah menyertakan pre-signed URL pada daftar dokumen; fallback
        // ke endpoint /documents/:id/url hanya jika URL belum tersedia.
        await Promise.all(
            docs.map(async (doc) => {
                if (doc.url) return doc;
                try {
                    const urlData = await httpClient.get<{ data: { url: string } }>(`/documents/${doc.id}/url`);
                    doc.url = urlData.data?.url;
                } catch (err) {
                    if (import.meta.env.DEV) console.error("Failed to fetch url for document", doc.id, err);
                }
                return doc;
            })
        );

        return docs;
    } catch {
        return [];
    }
};

export interface CreateOrderResponseData {
    id: string;
    payment_access_token?: string;
    payment_access_expires_at?: string;
}

export const createOrderApi = async (
    data: CreateOrderRequest,
    idempotencyKey?: string
): Promise<{ data: CreateOrderResponseData; message: string; status: string }> => {
    return httpClient.post<{ data: CreateOrderResponseData; message: string; status: string }>(
        '/orders/customer',
        data,
        { idempotencyKey: idempotencyKey ?? true }
    );
};

export const createOrderAdminApi = async (
    data: CreateOrderAdminRequest
): Promise<{ data: CreateOrderResponseData; message: string; status: string }> => {
    return httpClient.post<{ data: CreateOrderResponseData; message: string; status: string }>(
        '/orders/admin',
        data,
        { idempotencyKey: true }
    );
};

export const uploadCustomerDocument = async (
    orderId: string,
    documentType: string,
    file: File
): Promise<unknown> => {
    const formData = new FormData();
    formData.append('order_id', orderId);
    formData.append('document_type', documentType);
    formData.append('document_file', file);

    return httpClient.post<unknown>('/documents/customer', formData);
};

export const getKTLOrders = async (): Promise<OrderKTLResponse[]> => {
    try {
        const data = await httpClient.get<{ data: OrderKTLResponse[] }>('/orders/ktl');
        return data.data || [];
    } catch {
        return [];
    }
};

export const createOrderKTL = async (
    formData: FormData
): Promise<{ data: OrderKTLResponse; message: string; status: string }> => {
    return httpClient.post<{ data: OrderKTLResponse; message: string; status: string }>(
        '/orders/ktl',
        formData,
        { idempotencyKey: true }
    );
};

export const updateKtlStatus = async (
    orderId: string,
    payload: { status: string; notes?: string }
): Promise<{ data: unknown; status: string }> => {
    return httpClient.patch<{ data: unknown; status: string }>(`/orders/ktl/${orderId}/status`, payload);
};

export const verifyCustomerDocument = async (documentId: string, is_verified: boolean): Promise<unknown> => {
    return httpClient.patch<unknown>(`/documents/${documentId}/verify`, { is_verified });
};

export const getOrderKTLByID = async (id: string): Promise<{ data: OrderKTLResponse; status: string }> => {
    return httpClient.get<{ data: OrderKTLResponse; status: string }>(`/orders/ktl/${id}`);
};
