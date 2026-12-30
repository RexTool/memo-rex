export interface PullRequest {
  id: number;
  repository_id: number;
  repository_name: string;
  number: number;
  title: string;
  description: string | null;
  author: string | null;
  state: string;
  merged: boolean;

  baseBranch: string;
  headBranch: string;
  baseSha: string;
  headSha: string;

  created_at: string;
  updated_at: string;
  closed_at: string | null;
  merged_at: string | null;
}
