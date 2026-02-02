import { SearchParams } from "./SearchParams.interface";

export interface LabelSearchParams extends SearchParams {
  repository_id: number;
}
