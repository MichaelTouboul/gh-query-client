import { SearchKind, SearchParams } from "../models";
import { buildQuery } from "./query";

export function validatePagination(params: SearchParams): {
  page: number;
  perPage: number;
} {
  const page = params.page ?? 1;
  const perPage = params.per_page ?? 30;
  if (perPage < 1 || perPage > 100) {
    throw new RangeError("per_page must be 1..100");
  }
  if (page < 1) {
    throw new RangeError("page must be >= 1");
  }
  if ((page - 1) * perPage >= 1000) {
    throw new RangeError("page/per_page would start beyond the 1000 search cap");
  }
  return { page, perPage };
}

/**
 * Build a /search/{kind} URL with validated pagination.
 * Note: GitHub enforces a 1000-result window ((page-1)*per_page < 1000) and per-endpoint rate limits
 * (e.g., commits search 10 req/min). Callers should pace requests accordingly.
 */
export function buildSearchUrl(
  baseUrl: string,
  kind: SearchKind,
  params: SearchParams,
): URL {
  const { page, perPage } = validatePagination(params);
  const q = buildQuery(params.q);
  if (!q) {
    throw new RangeError("q must be a non-empty query");
  }
  const url = new URL(`${baseUrl.replace(/\/+$/, "")}/search/${kind}`);
  url.searchParams.set("q", q);
  url.searchParams.set("page", String(page));
  url.searchParams.set("per_page", String(perPage));
  return url;
}
