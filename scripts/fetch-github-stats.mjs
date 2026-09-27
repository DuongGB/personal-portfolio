import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STATS_FILE = path.resolve(__dirname, '../src/data/githubStats.json');

const USERNAME = 'DuongGB';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || process.env.VITE_GITHUB_TOKEN || '';

const BYTES_PER_LINE = {
  Java: 38,
  JavaScript: 34,
  TypeScript: 36,
  Python: 30,
  Go: 32,
  HTML: 35,
  CSS: 30,
  SCSS: 30,
  Less: 30,
  Shell: 28,
  Dockerfile: 32,
  default: 35,
};

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    const headers = {
      'User-Agent': 'NodeJS-Portfolio-Stats',
      Accept: 'application/vnd.github.v3+json',
    };
    if (GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
    }

    https
      .get(url, { headers }, (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          if (res.statusCode === 200) {
            try {
              resolve(JSON.parse(data));
            } catch (err) {
              reject(err);
            }
          } else {
            let errorMsg = `HTTP ${res.statusCode}`;
            try {
              const parsed = JSON.parse(data);
              if (parsed.message) errorMsg += `: ${parsed.message}`;
            } catch {}
            reject(new Error(errorMsg));
          }
        });
      })
      .on('error', reject);
  });
}

async function updateStats() {
  console.log(`[GitHub Stats] Fetching repositories for user: ${USERNAME}...`);
  try {
    const repos = await fetchJson(`https://api.github.com/users/${USERNAME}/repos?per_page=100&type=owner`);

    if (!Array.isArray(repos)) {
      throw new Error('Repos response is not an array.');
    }

    const publicNonForkRepos = repos.filter((r) => !r.fork);
    console.log(`[GitHub Stats] Found ${publicNonForkRepos.length} public non-fork repositories.`);

    const languageBytes = {};
    let totalBytes = 0;

    for (const repo of publicNonForkRepos) {
      try {
        const langs = await fetchJson(`https://api.github.com/repos/${USERNAME}/${repo.name}/languages`);
        for (const [lang, bytes] of Object.entries(langs)) {
          languageBytes[lang] = (languageBytes[lang] || 0) + bytes;
          totalBytes += bytes;
        }
      } catch (err) {
        console.warn(`[GitHub Stats] Skipping ${repo.name}: ${err.message}`);
      }
      // Tránh burst requests
      await new Promise((r) => setTimeout(r, 100));
    }

    if (totalBytes === 0) {
      console.warn('[GitHub Stats] No bytes calculated. Preserving existing snapshot.');
      return;
    }

    let coreLines = 0;
    const languages = [];

    for (const [lang, bytes] of Object.entries(languageBytes)) {
      const factor = BYTES_PER_LINE[lang] || BYTES_PER_LINE.default;
      const estimated = Math.round(bytes / factor);
      // Chỉ tính core code (Java, JS, TS, HTML, CSS...)
      if (['Java', 'JavaScript', 'TypeScript'].includes(lang)) {
        coreLines += estimated;
      }
      languages.push({
        name: lang,
        bytes,
        estimatedLines: estimated,
        percentage: Number(((bytes / totalBytes) * 100).toFixed(1)),
      });
    }

    languages.sort((a, b) => b.bytes - a.bytes);

    const formattedLines = `${Math.floor(coreLines / 1000)}k+`;

    const snapshot = {
      username: USERNAME,
      totalRepos: publicNonForkRepos.length,
      totalLines: coreLines,
      totalLinesFormatted: formattedLines,
      totalSourceBytes: totalBytes,
      languages,
      lastUpdated: new Date().toISOString(),
    };

    fs.writeFileSync(STATS_FILE, JSON.stringify(snapshot, null, 2), 'utf-8');
    console.log(`[GitHub Stats] Successfully updated stats to ${STATS_FILE}`);
    console.log(`[GitHub Stats] Total Core Lines of Code: ${formattedLines} (${coreLines} lines across ${publicNonForkRepos.length} repos).`);
  } catch (err) {
    console.error(`[GitHub Stats] Failed to sync: ${err.message}`);
    console.info('[GitHub Stats] Existing static snapshot in src/data/githubStats.json will continue to be used.');
  }
}

updateStats();
