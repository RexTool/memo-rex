import type { Octokit } from "@octokit/rest";
import type { PullRequest } from "../types/pullRequest.js";

export async function getPullRequest(
  github: Octokit,
  owner: string,
  repo: string,
  pull_number: number,
): Promise<PullRequest> {
  const response = await github.rest.pulls.get({
    owner,
    repo,
    pull_number,
  });

  return {
    id: response.data.id,
    repository_id: response.data.base.repo.id,
    repository_name: response.data.base.repo.full_name,
    number: response.data.number,
    title: response.data.title,
    description: response.data.body,
    author: response.data.user?.login ?? null,
    state: response.data.state,
    merged: response.data.merged,

    baseBranch: response.data.base.ref,
    headBranch: response.data.head.ref,
    baseSha: response.data.base.sha,
    headSha: response.data.head.sha,

    created_at: response.data.created_at,
    updated_at: response.data.updated_at,
    closed_at: response.data.closed_at,
    merged_at: response.data.merged_at,
  };
}
