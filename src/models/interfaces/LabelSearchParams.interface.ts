import { SearchParams } from "./SearchParams.interface";

// Labels search only accepts a plain keyword string and requires repository_id.
export interface LabelSearchParams
  extends Omit<SearchParams, "q" | "textMatches"> {
  q: string;
  repository_id: number;
}
