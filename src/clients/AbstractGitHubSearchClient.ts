import { GitHubSearchError } from "../errors/GitHubSearchError";
import {
  ClientOptions,
  SearchKind,
  SearchParams,
  SearchResult,
} from "../models";
import { numHeader } from "../utils/query";
import { buildSearchUrl } from "../utils/search";

export abstract class AbstractGitHubSearchClient<T, P extends SearchParams = SearchParams> {
  protected abstract readonly kind: SearchKind;
  private readonly baseUrl: string;
  private readonly token?: string;
  private readonly authScheme: "Bearer" | "token";
  private readonly userAgent: string;

  protected constructor(opts: ClientOptions = {}) {
    this.baseUrl = (opts.baseUrl ?? "https://api.github.com").replace(
      /\/+$/,
      "",
    );
    this.token = opts.token;
    this.authScheme = opts.authScheme ?? "Bearer";
    this.userAgent = opts.userAgent ?? "minimal-github-search-client/1.0";
  }

  protected customizeUrl(_url: URL, _params: P): void {
    // hook for subclasses that need extra query params
  }

  protected customizeHeaders(
    _headers: Record<string, string>,
    _params: P,
  ): void {
    // hook for subclasses that need special media types or headers.
    // mutate in place; keep Authorization and User-Agent unless you explicitly need to override them.
  }

  async search(params: P): Promise<SearchResult<T>> {
    const url = buildSearchUrl(this.baseUrl, this.kind, params);
    this.customizeUrl(url, params);

    const headers: Record<string, string> = {
      Accept: params.textMatches
        ? "application/vnd.github.text-match+json"
        : "application/vnd.github+json",
      "User-Agent": this.userAgent,
    };
    if (this.token) {
      headers.Authorization = `${this.authScheme} ${this.token}`;
    }
    this.customizeHeaders(headers, params);

    const res = await fetch(url, {
      method: "GET",
      headers,
      signal: params.signal,
    });
    const rate = {
      limit: numHeader(res.headers.get("x-ratelimit-limit")),
      remaining: numHeader(res.headers.get("x-ratelimit-remaining")),
      reset: numHeader(res.headers.get("x-ratelimit-reset")),
    };

    if (!res.ok) {
      let body: any = undefined;
      try {
        body = await res.json();
      } catch {
        // ignore JSON parsing issues
      }

      const err = new GitHubSearchError(
        body?.message ?? `HTTP ${res.status}`,
        res.status,
      );
      err.docs = body?.documentation_url;
      err.errors = body?.errors;
      err.rateLimit = rate;
      if (res.status === 422) err.code = "validation_failed";
      else if (
        res.status === 403 &&
        (rate.remaining === 0 || /rate limit/i.test(body?.message ?? ""))
      ) {
        err.code = "rate_limit_exceeded";
      } else {
        err.code = "http_error";
      }
      throw err;
    }

    return (await res.json()) as SearchResult<T>;
  }
}
