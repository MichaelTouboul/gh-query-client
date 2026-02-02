import { AbstractGitHubSearchClient } from "./AbstractGitHubSearchClient";
import { CommitItem } from "../models";

export class CommitSearchClient extends AbstractGitHubSearchClient<CommitItem> {
  protected readonly kind = "commits";
}
