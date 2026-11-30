import type { Metadata } from 'next';
import AboutContent from './AboutContent';
import { getLeetCodeData } from '@/lib/leetcode';
import { getGitHubData } from '@/lib/github';
import { getValorantRank } from '@/lib/valorant';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Ayush Pandey: full-stack developer and MCA (AI & ML) student building web apps, desktop tools and AI-powered products.',
  alternates: { canonical: '/about' },
};

export const revalidate = 21600; // re-fetch LeetCode and GitHub stats every 6 hours

export default async function AboutPage() {
  const [leetcode, github, valorant] = await Promise.all([
    site.leetcodeUser ? getLeetCodeData(site.leetcodeUser) : null,
    site.githubUser ? getGitHubData(site.githubUser) : null,
    getValorantRank(),
  ]);
  return <AboutContent leetcode={leetcode} github={github} valorant={valorant} />;
}
