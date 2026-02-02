import { AbstractGitHubSearchClient } from "./AbstractGitHubSearchClient";
import { CommitItem } from "../models";

export class CommitSearchClient extends AbstractGitHubSearchClient<CommitItem> {
  protected readonly kind = "commits";

  protected customizeHeaders(
    headers: Record<string, string>,
    params: { textMatches?: boolean },
  ): void {
    const base = "application/vnd.github.cloak-preview+json";
    headers.Accept = params.textMatches
      ? `${base}, application/vnd.github.text-match+json`
      : base;
  }
}
