import "dotenv/config";
import { createGitHubClient } from "./github/client.js";
import { getPullRequest } from "./github/pullRequest.js";
import { getPullRequestCommits } from "./github/commit.js";

async function main() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    throw new Error("Missing GitHub Token");
  }
  const github = createGitHubClient(token);

  const pullRequest = await getPullRequest(github, "RexTool", "memo-rex", 7);
  const commits = await getPullRequestCommits(github, "RexTool", "memo-rex", 7);

  console.log(pullRequest);
  console.log(JSON.stringify(commits, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
