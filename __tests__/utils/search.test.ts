import { buildSearchUrl } from "../../src/utils/search";
import { SearchParams } from "../../src/models";

describe("buildSearchUrl", () => {
  const base = "https://api.github.com";

  it("builds a search URL with query and pagination", () => {
    const params: SearchParams = { q: "foo bar", page: 2, per_page: 50 };
    const url = buildSearchUrl(base, "repositories", params);
    expect(url.toString()).toBe(
      "https://api.github.com/search/repositories?q=foo+bar&page=2&per_page=50",
    );
  });

  it("throws on empty query", () => {
    const params: SearchParams = { q: "   " };
    expect(() => buildSearchUrl(base, "users", params)).toThrow(
      /non-empty query/i,
    );
  });

  it("throws when per_page is out of range", () => {
    const params: SearchParams = { q: "foo", per_page: 101 };
    expect(() => buildSearchUrl(base, "issues", params)).toThrow(/per_page/i);
  });

  it("throws when page is less than 1", () => {
    const params: SearchParams = { q: "foo", page: 0 };
    expect(() => buildSearchUrl(base, "code", params)).toThrow(/page must be >= 1/i);
  });

  it("throws when offset exceeds 1000-result window", () => {
    const params: SearchParams = { q: "foo", page: 11, per_page: 100 };
    expect(() => buildSearchUrl(base, "code", params)).toThrow(/1000 search cap/i);
  });
});
