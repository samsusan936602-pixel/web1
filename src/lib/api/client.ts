import type { ApiResult } from "../types";

type RequestJsonOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  headers?: HeadersInit;
};

export async function requestJson<T>(url: string, options: RequestJsonOptions = {}): Promise<ApiResult<T>> {
  try {
    const response = await fetch(url, {
      method: options.method ?? (options.body === undefined ? "GET" : "POST"),
      headers: {
        "content-type": "application/json",
        ...options.headers
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body)
    });
    const payload = (await response.json()) as ApiResult<T>;

    if (!response.ok && payload.ok) {
      return {
        ok: false,
        error: {
          code: "server_error",
          message: "The request could not be completed."
        }
      };
    }

    return payload;
  } catch {
    return {
      ok: false,
      error: {
        code: "server_error",
        message: "Network request failed. Please try again."
      }
    };
  }
}
