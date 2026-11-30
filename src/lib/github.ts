// Public GitHub stats, fetched on the server and cached.
export interface GitHubData {
  username: string;
  contributionsLastYear: number;
  /** day (yyyy-mm-dd) -> contributions */
  calendar: Record<string, number>;
  repos: number;
  stars: number;
  followers: number;
}

const REVALIDATE = 60 * 60 * 6; // 6 hours

export async function getGitHubData(username: string): Promise<GitHubData | null> {
  try {
    const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-stats' };
    const [contribRes, userRes, reposRes] = await Promise.all([
      // Open-source API that reads the public contribution calendar from your GitHub profile.
      fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, { next: { revalidate: REVALIDATE } }),
      fetch(`https://api.github.com/users/${username}`, { headers, next: { revalidate: REVALIDATE } }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&type=owner`, { headers, next: { revalidate: REVALIDATE } }),
    ]);
    if (!contribRes.ok) return null;

    const contrib = await contribRes.json();
    const calendar: Record<string, number> = {};
    for (const day of contrib.contributions ?? []) calendar[day.date] = day.count;

    const user = userRes.ok ? await userRes.json() : null;
    const repos: { stargazers_count: number; fork: boolean }[] = reposRes.ok ? await reposRes.json() : [];

    return {
      username,
      contributionsLastYear: contrib.total?.lastYear ?? Object.values(calendar).reduce((a, b) => a + b, 0),
      calendar,
      repos: user?.public_repos ?? repos.length,
      stars: Array.isArray(repos) ? repos.filter((r) => !r.fork).reduce((a, r) => a + r.stargazers_count, 0) : 0,
      followers: user?.followers ?? 0,
    };
  } catch {
    return null;
  }
}
