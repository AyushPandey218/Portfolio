// Live Valorant rank via the unofficial HenrikDev API (needs a free key in HENRIK_API_KEY).
// Get one: join their Discord → #get-a-key → "VALORANT (Basic Key)".
export interface ValorantRank {
  rank: string; // e.g. "Diamond 2"
  icon: string | null;
}

export const valorantAccount = { name: 'Ayuwush', tag: 'CR7', region: 'ap' };

export async function getValorantRank(): Promise<ValorantRank | null> {
  const key = process.env.HENRIK_API_KEY;
  if (!key) return null;
  const { name, tag, region } = valorantAccount;
  try {
    const res = await fetch(
      `https://api.henrikdev.xyz/valorant/v2/mmr/${region}/${encodeURIComponent(name)}/${encodeURIComponent(tag)}`,
      { headers: { Authorization: key }, next: { revalidate: 60 * 60 * 3 } }, // refresh every 3 hours
    );
    if (!res.ok) return null;
    const json = await res.json();
    const current = json?.data?.current_data;
    const rank: string | undefined = current?.currenttierpatched;
    if (!rank || /unrated|unranked/i.test(rank)) return null;
    return { rank, icon: current?.images?.small ?? null };
  } catch {
    return null;
  }
}
