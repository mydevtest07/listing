/**
 * Shared API client for Laravel backend.
 * Uses NEXT_PUBLIC_API_URL (Next.js). Default: http://127.0.0.1:8000/api
 */

export type ApiErrorPayload = {
  message?: string;
  errors?: Record<string, string[]>;
  success?: boolean;
};

export class ApiError extends Error {
  status: number;
  errors: Record<string, string[]>;
  payload: ApiErrorPayload;

  constructor(status: number, payload: ApiErrorPayload) {
    super(payload.message || `Request failed with status ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.errors = payload.errors ?? {};
    this.payload = payload;
  }
}

export function getApiBaseUrl() {
  return (
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
    "http://127.0.0.1:8000/api"
  );
}

type RequestOptions = {
  method?: string;
  body?: unknown;
  signal?: AbortSignal;
  headers?: Record<string, string>;
  credentials?: RequestCredentials;
};

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const payload = await apiRequestRaw<T>(path, options);
  return (payload.data ?? payload) as T;
}

export async function apiRequestRaw<T>(
  path: string,
  options: RequestOptions = {},
): Promise<ApiErrorPayload & { data?: T; meta?: unknown; success?: boolean }> {
  const url = `${getApiBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: options.method ?? "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(options.headers ?? {}),
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      credentials: options.credentials,
      signal: options.signal,
      cache: "no-store",
    });
  } catch {
    throw new ApiError(0, {
      message: "Network error. Please check that the Laravel API is running.",
    });
  }

  const payload = (await response.json().catch(() => ({}))) as ApiErrorPayload & {
    data?: T;
    meta?: unknown;
    success?: boolean;
  };

  if (!response.ok) {
    throw new ApiError(response.status, {
      message:
        payload.message ||
        (response.status === 404
          ? "Resource not found."
          : response.status === 422
            ? "Validation failed."
            : response.status >= 500
              ? "Server error. Please try again later."
              : "Request failed."),
      errors: payload.errors,
      success: false,
    });
  }

  return payload;
}
