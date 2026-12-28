import { ApiError } from './apiError';
import { API_BASE_URL } from './config';
import { clearAdminToken } from './authToken';
import { ADMIN_PATHS } from '../shared/utils/constants';
import { reportError } from '../shared/utils/errorReporting';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';

export interface RequestOptions extends Omit<RequestInit, 'body' | 'method'> {
    body?: unknown;
    params?: Record<string, string | number | boolean | undefined | null>;
    retries?: number;
    retryDelay?: number;
    skipAuth?: boolean;
    timeout?: number;
    idempotencyKey?: string | boolean;
    deduplicate?: boolean;
}

export function generateIdempotencyKey(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}

const IDEMPOTENT_METHODS: ReadonlySet<HttpMethod> = new Set(['GET', 'HEAD', 'OPTIONS']);

export class HttpClient {
    private customBaseUrl?: string;
    private inFlightRequests = new Map<string, Promise<unknown>>();

    constructor(baseUrl?: string) {
        if (baseUrl) {
            this.customBaseUrl = baseUrl.replace(/\/+$/, '');
        }
    }

    public getBaseUrl(): string {
        if (this.customBaseUrl) {
            return this.customBaseUrl;
        }

        try {
            if (typeof API_BASE_URL !== 'undefined' && API_BASE_URL) {
                return API_BASE_URL.replace(/\/+$/, '');
            }
        } catch {
            if (import.meta.env.DEV) console.warn('API_BASE_URL is not defined');
        }

        const envUrl = import.meta.env.VITE_API_BASE_URL || '';
        return envUrl ? envUrl.replace(/\/+$/, '') : '';
    }

    
    private buildUrl(endpoint: string, params?: Record<string, string | number | boolean | undefined | null>): string {
        let fullUrl: string;

        if (/^https?:\/\//i.test(endpoint)) {
            fullUrl = endpoint;
        } else {
            const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
            fullUrl = `${this.getBaseUrl()}${cleanEndpoint}`;
        }

        if (params && Object.keys(params).length > 0) {
            const urlObj = new URL(
                fullUrl,
                this.getBaseUrl() || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost')
            );
            Object.entries(params).forEach(([key, val]) => {
                if (val !== undefined && val !== null) {
                    urlObj.searchParams.set(key, String(val));
                }
            });
            fullUrl = urlObj.toString();
        }

        return fullUrl;
    }

    private prepareHeaders(
        body: unknown,
        customHeaders?: HeadersInit,
        idempotencyKey?: string
    ): Headers {
        const headers = new Headers(customHeaders || {});

        // Autentikasi admin memakai cookie HttpOnly yang dikirim otomatis oleh
        // browser (credentials: 'include'); tidak ada token yang dibaca JS.

        if (idempotencyKey && !headers.has('Idempotency-Key')) {
            headers.set('Idempotency-Key', idempotencyKey);
        }

        const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
        const isUrlSearchParams = typeof URLSearchParams !== 'undefined' && body instanceof URLSearchParams;

        if (!isFormData && !isUrlSearchParams && !headers.has('Content-Type')) {
            headers.set('Content-Type', 'application/json');
        }

        return headers;
    }

    private calculateRetryDelay(attempt: number, baseDelay: number, retryAfterHeader?: string | null): number {
        if (retryAfterHeader) {
            const parsedSeconds = parseInt(retryAfterHeader, 10);
            if (!isNaN(parsedSeconds) && parsedSeconds > 0) {
                return parsedSeconds * 1000;
            }
        }

        const exponential = baseDelay * Math.pow(2, attempt);
        const maxDelay = 10000; 
        const jittered = exponential * (0.5 + Math.random() * 0.5);
        return Math.min(jittered, maxDelay);
    }

    private async executeFetch(
        url: string,
        method: HttpMethod,
        headers: Headers,
        formattedBody: BodyInit | null | undefined,
        fetchOptions: Omit<RequestInit, 'body' | 'method' | 'headers'>,
        timeoutMs: number
    ): Promise<Response> {
        const controller = new AbortController();
        let isTimedOut = false;

        const timeoutId = setTimeout(() => {
            isTimedOut = true;
            controller.abort(new Error(`Request timeout setelah ${timeoutMs}ms`));
        }, timeoutMs);

        let cleanupSignalListener: (() => void) | undefined;
        if (fetchOptions.signal) {
            const externalSignal = fetchOptions.signal;
            if (externalSignal.aborted) {
                clearTimeout(timeoutId);
                controller.abort(externalSignal.reason);
            } else {
                const onAbort = () => controller.abort(externalSignal.reason);
                externalSignal.addEventListener('abort', onAbort, { once: true });
                cleanupSignalListener = () => externalSignal.removeEventListener('abort', onAbort);
            }
        }

        try {
            const response = await fetch(url, {
                credentials: 'include',
                ...fetchOptions,
                method,
                headers,
                body: formattedBody,
                signal: controller.signal,
            });
            return response;
        } catch (error: unknown) {
            if (isTimedOut) {
                throw ApiError.networkError(new Error(`Request timeout (${timeoutMs}ms) ke ${url}`));
            }
            throw error;
        } finally {
            clearTimeout(timeoutId);
            if (cleanupSignalListener) {
                cleanupSignalListener();
            }
        }
    }

    public async request<T = unknown>(
        endpoint: string,
        method: HttpMethod,
        options: RequestOptions = {}
    ): Promise<T> {
        const isSafe = IDEMPOTENT_METHODS.has(method);

        const defaultRetries = isSafe ? 2 : 0;
        const retries = options.retries !== undefined ? options.retries : defaultRetries;

        const {
            body,
            params,
            retryDelay = 1000,
            skipAuth = false,
            timeout = 15000,
            idempotencyKey: customIdempotencyKey,
            deduplicate = isSafe,
            headers: customHeaders,
            ...fetchOptions
        } = options;

        const url = this.buildUrl(endpoint, params);
        const dedupeKey = deduplicate && isSafe
            ? `${method}:${url}:${skipAuth ? 'noauth' : 'cookie'}`
            : null;

        if (dedupeKey && this.inFlightRequests.has(dedupeKey)) {
            return this.inFlightRequests.get(dedupeKey)! as Promise<T>;
        }

        let finalIdempotencyKey: string | undefined;
        if (typeof customIdempotencyKey === 'string' && customIdempotencyKey.trim()) {
            finalIdempotencyKey = customIdempotencyKey;
        } else if (customIdempotencyKey === true || (!isSafe && retries > 0)) {
            finalIdempotencyKey = generateIdempotencyKey();
        }

        const headers = this.prepareHeaders(body, customHeaders, finalIdempotencyKey);

        let formattedBody = body as BodyInit | null | undefined;
        const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
        const isUrlSearchParams = typeof URLSearchParams !== 'undefined' && body instanceof URLSearchParams;

        if (body !== undefined && body !== null && !isFormData && !isUrlSearchParams && typeof body === 'object') {
            formattedBody = JSON.stringify(body);
        }

        const executionPromise = (async (): Promise<T> => {
            for (let attempt = 0; attempt <= retries; attempt++) {
                try {
                    const response = await this.executeFetch(
                        url,
                        method,
                        headers,
                        formattedBody,
                        fetchOptions,
                        timeout
                    );

                    if (response.status === 502 || response.status === 503 || response.status === 504) {
                        if (attempt < retries) {
                            const delay = this.calculateRetryDelay(
                                attempt,
                                retryDelay,
                                response.headers.get('Retry-After')
                            );
                            await new Promise((res) => setTimeout(res, delay));
                            continue;
                        }
                    }

                    let data: unknown = null;
                    const contentType = response.headers.get('content-type') || '';
                    const isJson = contentType.includes('application/json');

                    if (response.status !== 204) {
                        if (isJson) {
                            data = await response.json().catch(() => null);
                        } else {
                            data = await response.text().catch(() => null);
                        }
                    }

                    if (!response.ok) {
                        if (response.status === 401 && !skipAuth) {
                            clearAdminToken();

                            const isOnAdminPage = ADMIN_PATHS.some((path) =>
                                window.location.pathname.startsWith(path)
                            );

                            if (isOnAdminPage) {
                                window.location.href = "/admin";
                            }
                        }

                        throw ApiError.fromResponse(response, data);
                    }

                    return data as T;
                } catch (err: unknown) {
                    if (err instanceof ApiError && !err.isNetworkError) {
                        if (err.status >= 500) {
                            reportError(err, {
                                source: 'api',
                                method,
                                endpoint,
                                status: err.status,
                            });
                        }
                        throw err;
                    }
                    if (attempt < retries) {
                        const delay = this.calculateRetryDelay(attempt, retryDelay);
                        await new Promise((res) => setTimeout(res, delay));
                        continue;
                    }

                    if (err instanceof ApiError) {
                        if (!fetchOptions.signal?.aborted) {
                            reportError(err, {
                                source: 'api',
                                method,
                                endpoint,
                                status: err.status,
                            });
                        }
                        throw err;
                    }

                    const apiError = ApiError.networkError(err);
                    if (!fetchOptions.signal?.aborted) {
                        reportError(apiError, {
                            source: 'api',
                            method,
                            endpoint,
                            status: 0,
                        });
                    }
                    throw apiError;
                }
            }

            throw ApiError.networkError(new Error('Maksimum percobaan request terlampaui.'));
        })();

        if (dedupeKey) {
            this.inFlightRequests.set(dedupeKey, executionPromise);
            executionPromise.finally(() => {
                this.inFlightRequests.delete(dedupeKey);
            });
        }

        return executionPromise;
    }

    /** HTTP GET */
    public get<T = unknown>(endpoint: string, options?: RequestOptions): Promise<T> {
        return this.request<T>(endpoint, 'GET', options);
    }

    /** HTTP POST */
    public post<T = unknown>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
        return this.request<T>(endpoint, 'POST', { ...options, body });
    }

    /** HTTP PUT */
    public put<T = unknown>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
        return this.request<T>(endpoint, 'PUT', { ...options, body });
    }

    /** HTTP PATCH */
    public patch<T = unknown>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
        return this.request<T>(endpoint, 'PATCH', { ...options, body });
    }

    /** HTTP DELETE */
    public delete<T = unknown>(endpoint: string, options?: RequestOptions): Promise<T> {
        return this.request<T>(endpoint, 'DELETE', options);
    }
}

/**
 * Singleton instance dari HttpClient yang siap digunakan langsung di seluruh aplikasi
 */
export const httpClient = new HttpClient();
