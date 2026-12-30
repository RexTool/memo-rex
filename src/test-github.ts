import process from "node:process";

async function testGitHub() {
  const { getOctokit } = await import("@actions/github");

  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    throw new Error("GitHub token is missing");
  }

  const octokit = getOctokit(token);

  const owner = "RexTool";
  const repo = "memo-rex";

  // Repository information
  const { data } = await octokit.rest.repos.get({
    owner,
    repo
  });

  console.log("\n--- Repository Information ---");
  console.log(data.name, data.owner.login, data.default_branch);

  // Pull requests
  const { data: pullRequests } = await octokit.rest.pulls.list({
    owner,
    repo,
    state: "all",
    per_page: 5
  });

  console.log("\n--- Pull Requests ---");

  for (const pr of pullRequests) {
    console.log(pr.number, pr.title, pr.state);
  }

  const selectedPR = pullRequests[0];

  if (selectedPR) {

    // Commits
    const { data: commits } = await octokit.rest.pulls.listCommits({
      owner,
      repo,
      pull_number: selectedPR.number,
      per_page: 5
    });

    console.log("\n--- Commits ---");

    for (const commit of commits) {
      console.log(commit.sha, commit.commit.message);
    }

    // Changed files
    const { data: files } = await octokit.rest.pulls.listFiles({
      owner,
      repo,
      pull_number: selectedPR.number,
      per_page: 5
    });

    console.log("\n--- Changed Files ---");

    for (const file of files) {
      console.log(file.filename, file.status);
      console.log("Additions:", file.additions);
      console.log("Deletions:", file.deletions);
    }

    // PR conversation comments
    const { data: prComments } = await octokit.rest.issues.listComments({
      owner,
      repo,
      issue_number: selectedPR.number,
      per_page: 5
    });

    console.log("\n--- PR Comments ---");

    for (const comment of prComments) {
      console.log("Author:", comment.user?.login);
      console.log("Comment:", comment.body);
    }

    // Pull request reviews
    const { data: reviews } = await octokit.rest.pulls.listReviews({
      owner,
      repo,
      pull_number: selectedPR.number,
      per_page: 5
    });

    console.log("\n--- PR Reviews ---");

    for (const review of reviews) {
      console.log("Reviewer:", review.user?.login);
      console.log("State:", review.state);
      console.log("Review:", review.body);
    }

    // Code review comments
    const { data: reviewComments } =
      await octokit.rest.pulls.listReviewComments({
        owner,
        repo,
        pull_number: selectedPR.number,
        per_page: 5
      });

    console.log("\n--- Code Review Comments ---");

    for (const comment of reviewComments) {
      console.log("File:", comment.path);
      console.log("Author:", comment.user?.login);
      console.log("Comment:", comment.body);
    }
  }

  // Repository issues
  const { data: issueResults } = await octokit.rest.issues.listForRepo({
    owner,
    repo,
    state: "all",
    per_page: 10
  });

  const issues = issueResults.filter((issue) => !issue.pull_request);

  console.log("\n--- Issues ---");

  for (const issue of issues) {
    console.log(issue.number, issue.title, issue.state);
  }

  const selectedIssue = issues[0];

  if (selectedIssue) {

    // Issue comments
    const { data: issueComments } = await octokit.rest.issues.listComments({
      owner,
      repo,
      issue_number: selectedIssue.number,
      per_page: 5
    });

    console.log("\n--- Issue Comments ---");

    for (const comment of issueComments) {
      console.log("Author:", comment.user?.login);
      console.log("Comment:", comment.body);
    }
  }
}

testGitHub().catch((error) => {
  console.error("GitHub connection error:", error.message);
  process.exitCode = 1;
});