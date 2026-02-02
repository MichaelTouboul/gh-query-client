import { Repository } from "./Repository.interface";

export interface CommitAuthor {
  date: string;
  name: string;
  email: string;
}

export interface CommitInfo {
  url: string;
  author: CommitAuthor;
  committer: CommitAuthor;
  message: string;
  comment_count?: number;
}

export interface CommitItem {
  url: string;
  sha: string;
  html_url: string;
  comments_url: string;
  commit: CommitInfo;
  author?: unknown;
  committer?: unknown;
  parents?: Array<{ url: string; html_url: string; sha: string }>;
  repository: Repository;
  score?: number;
  text_matches?: Array<{ object_url: string; object_type: string; property: string; fragment: string }>;
}
