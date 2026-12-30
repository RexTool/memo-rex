import { Octokit } from "@octokit/rest";

export function createGitHubClient(token: string | undefined, http: typeof fetch = fetch): Octokit {
  if (!token?.trim()) {
    throw new Error("Missing GitHub Token");
  }
  return new Octokit({ auth: token, request: { fetch: http } });
}
