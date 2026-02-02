import { AbstractGitHubSearchClient } from "./AbstractGitHubSearchClient";
import { LabelItem, LabelSearchParams } from "../models";

export class LabelSearchClient extends AbstractGitHubSearchClient<
  LabelItem,
  LabelSearchParams
> {
  protected readonly kind = "labels";

  protected customizeUrl(url: URL, params: LabelSearchParams): void {
    url.searchParams.set("repository_id", String(params.repository_id));
  }
}
