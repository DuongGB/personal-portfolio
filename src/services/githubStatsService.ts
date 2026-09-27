import defaultStats from '../data/githubStats.json';
import type { GithubStats } from '../types/github';

const CACHE_KEY = 'portfolio_github_stats';
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 giờ

export const githubStatsService = {
  /**
   * Lấy thống kê GitHub hiện tại (ưu tiên cache hợp lệ, fallback về JSON snapshot)
   */
  getStats(): GithubStats {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as { data: GithubStats; timestamp: number };
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
          return parsed.data;
        }
      }
    } catch {
      // Bỏ qua lỗi parsing localStorage
    }
    return defaultStats as GithubStats;
  },

  /**
   * Lưu cache thống kê vào LocalStorage
   */
  saveCache(stats: GithubStats): void {
    try {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          data: stats,
          timestamp: Date.now(),
        })
      );
    } catch {
      // Bỏ qua lỗi lưu cache (quota exceeded hoặc private mode)
    }
  },
};
