import { QueryInput } from "../types/QueryInput.type";

export interface SearchParams {
  q: QueryInput;
  page?: number; // default 1
  per_page?: number; // default 30,max 100
  textMatches?: boolean;
  signal?: AbortSignal;
}
