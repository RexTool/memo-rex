import process from "node:process";

const REPOSITORY = {
  owner: "RexTool",
  repo: "memo-rex",
};

const PAGE_SIZE = 5;

// Display retrieved information
function printSection(title: string, results: string[]) {
  console.log(`\n--- ${title} ---`);

  if (results.length === 0) {
    console.log("No results found in this sample.");
    return;
  }

  results.forEach((result) => console.log(result));
}

async function testGitHub() {
  const { getOctokit } = await import("@actions/github");

  // Authentication
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    throw new Error("GitHub token is missing");
  }

  const octokit = getOctokit(token);

  const options = {
    ...REPOSITORY,
    per_page: PAGE_SIZE,
  };

  // Repository information
  const { data: repository } = await octokit.rest.repos.get(REPOSITORY);

  printSection("Repository Information", [
    `Repository: ${repository.name}`,
    `Owner: ${repository.owner.login}`,
    `Default Branch: ${repository.default_branch}`,
  ]);

  // Pull requests
  const { data: pullRequests } = await octokit.rest.pulls.list({
    ...options,
    state: "all",
  });

  printSection(
    "Pull Requests",
    pullRequests.map((pr) => `#${pr.number} | ${pr.title} | ${pr.state}`),
  );

  const selectedPR = pullRequests[0];

  if (selectedPR) {
    const prOptions = {
      ...options,
      pull_number: selectedPR.number,
    };

    // Commits
    const { data: commits } = await octokit.rest.pulls.listCommits(prOptions);

    printSection(
      "Commits",
      commits.map((commit) => `${commit.sha} | ${commit.commit.message}`),
    );

    // Changed files
    const { data: files } = await octokit.rest.pulls.listFiles(prOptions);

    printSection(
      "Changed Files",
      files.map(
        (file) => `${file.filename} | ${file.status} | +${file.additions} -${file.deletions}`,
      ),
    );

    // Pull request comments
    const { data: prComments } = await octokit.rest.issues.listComments({
      ...options,
      issue_number: selectedPR.number,
    });

    printSection(
      "PR Comments",
      prComments.map((comment) => `${comment.user?.login}: ${comment.body}`),
    );

    // Pull request reviews
    const { data: reviews } = await octokit.rest.pulls.listReviews(prOptions);

    printSection(
      "PR Reviews",
      reviews.map((review) => `${review.user?.login} | ${review.state} | ${review.body ?? ""}`),
    );

    // Code review comments
    const { data: reviewComments } = await octokit.rest.pulls.listReviewComments(prOptions);

    printSection(
      "Code Review Comments",
      reviewComments.map((comment) => `${comment.path} | ${comment.user?.login}: ${comment.body}`),
    );
  }

  // Repository issues
  const { data: issueResults } = await octokit.rest.issues.listForRepo({
    ...options,
    state: "all",
    per_page: 10,
  });

  const issues = issueResults.filter((issue) => !issue.pull_request);

  printSection(
    "Issues",
    issues.map((issue) => `#${issue.number} | ${issue.title} | ${issue.state}`),
  );

  const selectedIssue = issues[0];

  if (selectedIssue) {
    const { data: issueComments } = await octokit.rest.issues.listComments({
      ...options,
      issue_number: selectedIssue.number,
    });

    printSection(
      "Issue Comments",
      issueComments.map((comment) => `${comment.user?.login}: ${comment.body}`),
    );
  }
}

// Execute and handle errors
testGitHub().catch((error: unknown) => {
  console.error(
    "GitHub connection error:",
    error instanceof Error ? error.message : "Unknown error",
  );

  process.exitCode = 1;
});
