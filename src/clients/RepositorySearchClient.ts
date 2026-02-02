import { AbstractGitHubSearchClient } from "./AbstractGitHubSearchClient";
import { Repository } from "../models";

export class RepositorySearchClient extends AbstractGitHubSearchClient<Repository> {
  protected readonly kind = "repositories";
}
