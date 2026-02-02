import { AbstractGitHubSearchClient } from "./AbstractGitHubSearchClient";
import { TopicItem } from "../models";

export class TopicSearchClient extends AbstractGitHubSearchClient<TopicItem> {
  protected readonly kind = "topics";

  protected customizeHeaders(
    headers: Record<string, string>,
    params: { textMatches?: boolean },
  ): void {
    const base = "application/vnd.github.mercy-preview+json";
    headers.Accept = params.textMatches
      ? `${base}, application/vnd.github.text-match+json`
      : base;
  }
}
