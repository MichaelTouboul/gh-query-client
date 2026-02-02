import { AbstractGitHubSearchClient } from "./AbstractGitHubSearchClient";
import { LabelItem, LabelSearchParams } from "../models";

export class LabelSearchClient extends AbstractGitHubSearchClient<
  LabelItem,
  LabelSearchParams
> {
  protected readonly kind = "labels";

  protected customizeUrl(url: URL, params: LabelSearchParams): void {
    if (
      !Number.isFinite(params.repository_id) ||
      params.repository_id <= 0
    ) {
      throw new RangeError("repository_id must be a positive number");
    }
    const q = params.q?.trim();
    if (!q) {
      throw new RangeError("q is required and must be a non-empty string");
    }

    url.searchParams.set("repository_id", String(params.repository_id));
  }
}
