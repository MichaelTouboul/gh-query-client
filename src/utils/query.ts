import { QueryInput } from "../models";

export function numHeader(v: string | null): number | undefined {
  if (!v) return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
}

export function quoteIfNeeded(v: string): string {
  // Quote only when whitespace is present; escape internal quotes.
  return /\s/.test(v) ? `"${v.replace(/"/g, '\\"')}"` : v;
}

export function buildQuery(input: QueryInput): string {
  if (typeof input === "string") return input.trim();
  const parts: string[] = [];
  // free-text terms
  if (input.terms) {
    const terms = Array.isArray(input.terms) ? input.terms : [input.terms];
    for (const t of terms) {
      const s = String(t).trim();
      if (s) parts.push(quoteIfNeeded(s));
    }
  }
  // qualifiers
  if (input.qualifiers) {
    for (const [key, rawVal] of Object.entries(input.qualifiers)) {
      if (rawVal === undefined || rawVal === null) continue;
      const vals = Array.isArray(rawVal) ? rawVal : [rawVal];
      const joined = vals
        .map((v) => String(v))
        .filter((v) => v.length > 0)
        .map((v) => quoteIfNeeded(v))
        .join(",");
      if (joined.length) parts.push(`${key}:${joined}`);
    }
  }
  return parts.join(" ").trim();
}
