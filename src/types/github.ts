export interface LanguageStat {
  name: string;
  bytes: number;
  estimatedLines: number;
  percentage: number;
}

export interface GithubStats {
  username: string;
  totalRepos: number;
  totalLines: number;
  totalLinesFormatted: string;
  totalSourceBytes: number;
  languages: LanguageStat[];
  lastUpdated: string;
}
