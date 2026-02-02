import { AbstractGitHubSearchClient } from "./AbstractGitHubSearchClient";
import { TopicItem } from "../models";

export class TopicSearchClient extends AbstractGitHubSearchClient<TopicItem> {
  protected readonly kind = "topics";
}
