export interface FileChange {
  filename: string;
  previous_filename: string | null;
  status: string;
  addition: number;
  deletion: number;
  patch: string | null;
}

export interface Commit {
  sha: string;
  message: string;
  author: string | null;
  timestamp: string | null;
  parent_shas: string[];
  files: FileChange[];
}
