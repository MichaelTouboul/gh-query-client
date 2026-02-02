import { AbstractGitHubSearchClient } from "./AbstractGitHubSearchClient";
import { User } from "../models";

export class UserSearchClient extends AbstractGitHubSearchClient<User> {
  protected readonly kind = "users";
}
