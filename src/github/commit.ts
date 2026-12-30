import type { Octokit } from "@octokit/rest";
import type { Commit } from "../types/commits.ts";

export async function getCommitDetails(
  github: Octokit,
  owner: string,
  repo: string,
  sha: string,
): Promise<Commit> {
  const params = {
    owner,
    repo,
    ref: sha,
    per_page: 100,
  };

  let page = 1;
  let response = await github.rest.repos.getCommit({
    ...params,
    page,
  });

  const data = response.data;
  const files = [...(data.files ?? [])];

  while (response.headers.link?.includes('rel="next"')) {
    response = await github.rest.repos.getCommit({
      ...params,
      page: ++page,
    });
    files.push(...(response.data.files ?? []));
  }

  return {
    sha: data.sha,
    message: data.commit.message,
    author: data.author?.login ?? null,
    timestamp: data.commit.author?.date ?? null,
    parent_shas: data.parents.map((parent) => parent.sha),

    files: files.map((file) => ({
      filename: file.filename,
      previous_filename: file.previous_filename ?? null,
      status: file.status,
      addition: file.additions,
      deletion: file.deletions,
      patch: file.patch ?? null,
    })),
  };
}

export async function getPullRequestCommits(
  github: Octokit,
  owner: string,
  repo: string,
  pullNumber: number,
): Promise<Commit[]> {
  const commits = await github.paginate(github.rest.pulls.listCommits, {
    owner,
    repo,
    pull_number: pullNumber,
    per_page: 100,
  });

  const results: Commit[] = [];

  for (const commit of commits) {
    results.push(await getCommitDetails(github, owner, repo, commit.sha));
  }

  return results;
}
