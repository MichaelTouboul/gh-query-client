import { AbstractGitHubSearchClient } from "./AbstractGitHubSearchClient";
import { Issue } from "../models";

export class IssueSearchClient extends AbstractGitHubSearchClient<Issue> {
  protected readonly kind = "issues";
}
