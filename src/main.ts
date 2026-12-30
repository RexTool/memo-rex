import * as core from "@actions/core";
import * as github from "@actions/github";
import { readFileSync } from "fs";

export async function run(): Promise<void> {
  try {
    const prNumber = github.context.payload.pull_request?.number;
    if (!prNumber) {
      return;
    }

    // Find the Require Reviewer
    const reviewer = readFileSync("REVIEWERS", "utf8").trim();
    if (!reviewer) {
      core.setFailed("No Reviewer found in REVIEWERS file");
      return;
    }

    // get All the reviewer for this PR
    const githubToken = core.getInput("github-token");
    const octokit = github.getOctokit(githubToken);

    const reviews = await octokit.rest.pulls.listReviews({
      owner: github.context.repo.owner,
      repo: github.context.repo.repo,
      pull_number: prNumber,
    });

    // Check if the required reviewer has approved the PR
    let approve = false;
    reviews.data.forEach((review) => {
      if (review.user?.login === reviewer && review.state === "APPROVED") {
        approve = true;
      }
    });

    if (!approve) {
      core.setFailed(`${reviewer} has not approved this PR`);
      return;
    }
  } catch (error) {
    core.setFailed(`Action failed with error: ${error}`);
  }
}
