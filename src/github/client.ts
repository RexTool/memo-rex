import { Octokit } from "@octokit/rest";

export function createGithubClient(token: string, http: typeof fetch = fetch): Octokit {
  if (!token?.trim()) {
    throw new Error("Missing Github Token");
  }
  return new Octokit({ auth: token, request: { fetch: http } });
}
