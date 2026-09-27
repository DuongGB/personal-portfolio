import { useSyncExternalStore } from 'react';
import { githubStatsService } from '../services/githubStatsService';
import type { GithubStats } from '../types/github';

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
}

function getSnapshot(): GithubStats {
  return githubStatsService.getStats();
}

export function useGithubStats() {
  const stats = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  return {
    stats,
    locFormatted: stats.totalLinesFormatted,
    totalLines: stats.totalLines,
    totalRepos: stats.totalRepos,
    languages: stats.languages,
    lastUpdated: stats.lastUpdated,
  };
}
