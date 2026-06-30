import { AppError } from '../errors/AppError';

export interface HttpRequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean | undefined>;
  timeoutMs?: number;
}

export interface HttpResponse<T> {
  data: T;
  status: number;
  headers: Record<string, string>;
}

export interface HttpClient {
  get<T>(url: string, options?: HttpRequestOptions): Promise<HttpResponse<T>>;
}

const DEFAULT_TIMEOUT_MS = 10000; // 10 seconds default

export const httpClient: HttpClient = {
  async get<T>(url: string, options?: HttpRequestOptions): Promise<HttpResponse<T>> {
    const { headers = {}, params = {}, timeoutMs = DEFAULT_TIMEOUT_MS } = options ?? {};

    // Construct URL query parameters
    const urlObj = new URL(url);
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null) {
        urlObj.searchParams.append(key, String(val));
      }
    });

    // Abort controller for timeouts
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(urlObj.toString(), {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          ...headers,
        },
        signal: controller.signal,
      });

      clearTimeout(id);

      // Extract response headers
      const responseHeaders: Record<string, string> = {};
      response.headers.forEach((value, key) => {
        responseHeaders[key] = value;
      });

      if (!response.ok) {
        const status = response.status;
        if (status === 429) {
          throw new AppError('RATE_LIMITED', 'Rate limit exceeded.', true);
        }
        if (status === 404) {
          throw new AppError('NOT_FOUND', 'Resource not found.', true);
        }
        if (status >= 500) {
          throw new AppError('PROVIDER_UNAVAILABLE', 'External service is currently down.', true);
        }
        throw new AppError('UNKNOWN', `HTTP Error: ${status} ${response.statusText}`, true);
      }

      const contentType = response.headers.get('content-type') ?? '';
      let data: T;
      if (contentType.includes('application/json')) {
        data = (await response.json()) as T;
      } else {
        data = (await response.text()) as unknown as T;
      }

      return {
        data,
        status: response.status,
        headers: responseHeaders,
      };
    } catch (error: any) {
      clearTimeout(id);

      // Re-throw AppError instances
      if (error instanceof AppError) {
        throw error;
      }

      // Check if abort was triggered by timeout
      if (error.name === 'AbortError') {
        throw new AppError('NETWORK_ERROR', 'Request timed out.', true, error);
      }

      // Network connection errors
      throw new AppError('NETWORK_ERROR', error.message || 'Network request failed.', true, error);
    }
  },
};
