export class GitHubSearchError extends Error {
  status: number;
  code?: "validation_failed" | "rate_limit_exceeded" | "http_error";
  docs?: string;
  errors?: unknown;
  rateLimit?: { limit?: number; remaining?: number; reset?: number };

  constructor(message: string, status: number) {
    super(message);
    this.name = "GitHubSearchError";
    this.status = status;
  }
}
