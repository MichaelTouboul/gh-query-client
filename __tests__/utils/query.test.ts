import { buildQuery, numHeader, quoteIfNeeded } from "../../src/utils/query";

describe("quoteIfNeeded", () => {
  it("returns original string when no whitespace", () => {
    expect(quoteIfNeeded("foo")).toBe("foo");
  });

  it("quotes and escapes when whitespace present", () => {
    expect(quoteIfNeeded('foo bar "baz"')).toBe('"foo bar \\"baz\\""');
  });
});

describe("numHeader", () => {
  it("returns undefined for null", () => {
    expect(numHeader(null)).toBeUndefined();
  });

  it("returns number for numeric string", () => {
    expect(numHeader("42")).toBe(42);
  });

  it("returns undefined for non-numeric string", () => {
    expect(numHeader("abc")).toBeUndefined();
  });
});

describe("buildQuery", () => {
  it("trims plain string input", () => {
    expect(buildQuery("  foo  ")).toBe("foo");
  });

  it("joins terms and qualifiers correctly", () => {
    const query = buildQuery({
      terms: ["addClass", "in:file"],
      qualifiers: {
        language: "js",
        repo: ["jquery/jquery", "octocat/Hello-World"],
      },
    });
    expect(query).toBe(
      "addClass in:file language:js repo:jquery/jquery,octocat/Hello-World",
    );
  });

  it("skips empty qualifier values", () => {
    const query = buildQuery({
      qualifiers: { repo: "", stars: [] },
    });
    expect(query).toBe("");
  });
});
