import { describe, it, expect, vi } from "vitest";
import { createGitHubClient } from "../../src/github/client.js";
import { getPullRequest } from "../../src/github/pullRequest.js";

const fixture = {
  id: 100,
  number: 58,
  title: "Fix timer bug",
  body: "Refactor timer management",
  user: { login: "developer" },
  state: "closed",
  merged: true,

  base: {
    ref: "main",
    sha: "base123",
    repo: {
      id: 500,
      full_name: "RexTool/memo-rex",
    },
  },

  head: {
    ref: "fix/timer",
    sha: "head456",
  },

  created_at: "2026-12-28T10:00:00Z",
  updated_at: "2026-12-29T10:00:00Z",
  merged_at: "2026-12-29T10:00:00Z",
  closed_at: "2026-12-29T10:00:00Z",
};

describe("Pull Request Collection", () => {
  it("retrieves and normalizes pull request metadata", async () => {
    const http = vi.fn<typeof fetch>().mockResolvedValue(Response.json(fixture));

    const github = createGitHubClient("test-token", http);

    const result = await getPullRequest(github, "RexTool", "memo-rex", 58);

    expect(result).toMatchObject({
      id: 100,
      number: 58,
      repository_id: 500,
      repository_name: "RexTool/memo-rex",
      title: "Fix timer bug",
      author: "developer",
      merged: true,
      headSha: "head456",
    });

    expect(http).toHaveBeenCalledTimes(1);

    expect(String(http.mock.calls[0]?.[0])).toBe(
      "https://api.github.com/repos/RexTool/memo-rex/pulls/58",
    );
  });

  it("handles missing descriptions and authors", async () => {
    const http = vi.fn<typeof fetch>().mockResolvedValue(
      Response.json({
        ...fixture,
        body: null,
        user: null,
      }),
    );

    const github = createGitHubClient("test-token", http);

    const result = await getPullRequest(github, "RexTool", "memo-rex", 58);

    expect(result.description).toBeNull();
    expect(result.author).toBeNull();
  });

  it.each([401, 403, 404])("handles GitHub API error %i", async (status) => {
    const http = vi
      .fn<typeof fetch>()
      .mockResolvedValue(Response.json({ message: "GitHub API error" }, { status }));

    const github = createGitHubClient("test-token", http);

    await expect(getPullRequest(github, "RexTool", "memo-rex", 58)).rejects.toMatchObject({
      status,
    });
  });

  it("rejects a missing GitHub token", () => {
    expect(() => createGitHubClient(undefined)).toThrow("Missing GitHub Token");
  });
});
