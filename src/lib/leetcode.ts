// Fetches public LeetCode stats on the server (no CORS issues) and caches them.
export interface LeetCodeData {
  username: string;
  ranking: number | null;
  solved: { all: number; easy: number; medium: number; hard: number };
  totals: { easy: number; medium: number; hard: number };
  streak: number;
  activeDays: number;
  /** day (UTC, yyyy-mm-dd) -> submissions */
  calendar: Record<string, number>;
}

const QUERY = `
query stats($username: String!) {
  allQuestionsCount { difficulty count }
  matchedUser(username: $username) {
    profile { ranking }
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    userCalendar { streak totalActiveDays submissionCalendar }
  }
}`;

export async function getLeetCodeData(username: string): Promise<LeetCodeData | null> {
  try {
    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: `https://leetcode.com/u/${username}/`,
        'User-Agent': 'Mozilla/5.0 (portfolio stats)',
      },
      body: JSON.stringify({ query: QUERY, variables: { username } }),
      next: { revalidate: 60 * 60 * 6 }, // refresh every 6 hours
    });
    if (!res.ok) return null;
    const json = await res.json();
    const user = json?.data?.matchedUser;
    if (!user) return null;

    const pick = (arr: { difficulty: string; count: number }[], d: string) =>
      arr.find((x) => x.difficulty === d)?.count ?? 0;
    const ac = user.submitStatsGlobal.acSubmissionNum;
    const all = json.data.allQuestionsCount;

    const raw: Record<string, number> = JSON.parse(user.userCalendar?.submissionCalendar || '{}');
    const calendar: Record<string, number> = {};
    for (const [ts, count] of Object.entries(raw)) {
      const day = new Date(Number(ts) * 1000).toISOString().slice(0, 10);
      calendar[day] = (calendar[day] ?? 0) + count;
    }

    return {
      username,
      ranking: user.profile?.ranking ?? null,
      solved: { all: pick(ac, 'All'), easy: pick(ac, 'Easy'), medium: pick(ac, 'Medium'), hard: pick(ac, 'Hard') },
      totals: { easy: pick(all, 'Easy'), medium: pick(all, 'Medium'), hard: pick(all, 'Hard') },
      streak: user.userCalendar?.streak ?? 0,
      activeDays: user.userCalendar?.totalActiveDays ?? 0,
      calendar,
    };
  } catch {
    return null;
  }
}
