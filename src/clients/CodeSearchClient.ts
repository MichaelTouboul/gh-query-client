import { AbstractGitHubSearchClient } from "./AbstractGitHubSearchClient";
import { CodeItem } from "../models";

export class CodeSearchClient extends AbstractGitHubSearchClient<CodeItem> {
  protected readonly kind = "code";
}
