# gh-query-client

Minimal TypeScript client for GitHub search endpoints (repositories, code, users, issues, commits, labels, topics) with strong typing and shared error handling.

## Installation

```bash
npm install
```

## Build

```bash
npm run build
```

## Tests

```bash
npm test
```

## Usage

```ts
import {
  RepositorySearchClient,
  CodeSearchClient,
  CommitSearchClient,
  LabelSearchClient,
  TopicSearchClient,
} from "./dist"; // or from src during development

const repos = await new RepositorySearchClient().search({ q: "tetris language:assembly" });
const code = await new CodeSearchClient().search({ q: "addClass in:file repo:jquery/jquery", textMatches: true });
const commits = await new CommitSearchClient().search({ q: "repo:octocat/Spoon-Knife css" });
const labels = await new LabelSearchClient().search({ q: "bug", repository_id: 64778136 });
const topics = await new TopicSearchClient().search({ q: "ruby is:featured" });
```

## Notes

- Respects GitHub search limits (per-page 1..100, 1000-result window).
- Commit and topic searches automatically set the required preview media types.
- Provide a personal access token via `ClientOptions` for authenticated requests or higher rate limits.
