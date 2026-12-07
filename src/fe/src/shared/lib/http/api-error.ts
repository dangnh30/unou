export interface ApiFieldError {
  field: string;
  message: string;
}

/**
 * Normalised error for every failed HTTP call.
 * Mirrors the backend RFC 9457 ProblemDetail (+ `errors` for validation failures).
 */
export class ApiError extends Error {
  readonly status: number;
  readonly title: string;
  readonly detail?: string;
  readonly fieldErrors: ApiFieldError[];

  constructor(params: { status: number; title: string; detail?: string; fieldErrors?: ApiFieldError[] }) {
    super(params.detail ?? params.title);
    this.name = "ApiError";
    this.status = params.status;
    this.title = params.title;
    this.detail = params.detail;
    this.fieldErrors = params.fieldErrors ?? [];
  }

  /** status 0 = network error / no response. */
  static network(cause: unknown): ApiError {
    const error = new ApiError({ status: 0, title: "Network error", detail: String(cause) });
    error.cause = cause;
    return error;
  }
}
