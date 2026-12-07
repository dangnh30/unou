import { z } from "zod";

import { env } from "@/config/env";

import { ApiError } from "./api-error";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface RequestOptions<T> {
  body?: unknown;
  headers?: HeadersInit;
  signal?: AbortSignal;
  /** Zod schema validating the response body. */
  schema?: z.ZodType<T>;
}

const problemDetailSchema = z.object({
  title: z.string().optional(),
  detail: z.string().optional(),
  errors: z.array(z.object({ field: z.string(), message: z.string() })).optional(),
});

/**
 * The ONLY place in the app that calls `fetch`.
 * Handles base URL, default headers and error normalisation into ApiError.
 */
export function createHttpClient(baseUrl: string) {
  async function request<T>(method: HttpMethod, path: string, options: RequestOptions<T> = {}): Promise<T> {
    const { body, headers, signal, schema } = options;

    let response: Response;
    try {
      response = await fetch(new URL(path, baseUrl), {
        method,
        signal,
        headers: {
          Accept: "application/json",
          ...(body !== undefined && { "Content-Type": "application/json" }),
          ...headers,
        },
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
    } catch (cause) {
      throw ApiError.network(cause);
    }

    const payload: unknown = response.status === 204 ? undefined : await response.json().catch(() => undefined);

    if (!response.ok) {
      const problem = problemDetailSchema.safeParse(payload);
      throw new ApiError({
        status: response.status,
        title: (problem.success && problem.data.title) || response.statusText || "Request failed",
        detail: problem.success ? problem.data.detail : undefined,
        fieldErrors: problem.success ? problem.data.errors : undefined,
      });
    }

    return schema ? schema.parse(payload) : (payload as T);
  }

  return {
    get: <T>(path: string, options?: Omit<RequestOptions<T>, "body">) => request<T>("GET", path, options),
    post: <T>(path: string, body?: unknown, options?: Omit<RequestOptions<T>, "body">) =>
      request<T>("POST", path, { ...options, body }),
    put: <T>(path: string, body?: unknown, options?: Omit<RequestOptions<T>, "body">) =>
      request<T>("PUT", path, { ...options, body }),
    patch: <T>(path: string, body?: unknown, options?: Omit<RequestOptions<T>, "body">) =>
      request<T>("PATCH", path, { ...options, body }),
    delete: <T>(path: string, options?: Omit<RequestOptions<T>, "body">) => request<T>("DELETE", path, options),
  };
}

export type HttpClient = ReturnType<typeof createHttpClient>;

/** Shared client bound to NEXT_PUBLIC_API_URL. */
export const httpClient = createHttpClient(env.NEXT_PUBLIC_API_URL);
