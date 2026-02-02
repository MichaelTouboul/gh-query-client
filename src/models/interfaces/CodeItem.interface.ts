import { Repository } from "./Repository.interface";
import { TextMatch } from "./TextMatch.interface";

export interface CodeItem {
  name: string;
  path: string;
  sha: string;
  url: string;
  git_url: string;
  html_url: string;
  repository: Pick<Repository, "id" | "full_name" | "html_url">;
  score?: number; // present when textMatches=true
  text_matches?: TextMatch[];
}
