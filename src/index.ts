import "dotenv/config";
import { createGitHubClient } from "./github/client.js";
import { getPullRequest } from "./github/pullRequest.js";

async function main() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    throw new Error("Missing GitHub Token");
  }
  const github = createGitHubClient(token);

  const pullRequest = await getPullRequest(github, "RexTool", "memo-rex", 1);

  console.log(pullRequest);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
