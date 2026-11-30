import NavBar from '@/components/sections/NavBar';
import Hero from '@/components/sections/Hero';
import Experience from '@/components/sections/Experience';
import TechStack from '@/components/sections/TechStack';
import Projects from '@/components/sections/Projects';
import Support from '@/components/sections/Support';
import CodingActivityStrip from '@/components/sections/CodingActivityStrip';
import { getGitHubData } from '@/lib/github';
import { getLeetCodeData } from '@/lib/leetcode';
import { site } from '@/lib/site';
import Footer from '@/components/sections/Footer';
import SectionDivider from '@/components/ui/SectionDivider';
import { StatusWidget } from '@/components/ui/DiscordStatus';

export const revalidate = 21600; // refresh GitHub and LeetCode stats every 6 hours

export default async function Home() {
  const [github, leetcode] = await Promise.all([
    site.githubUser ? getGitHubData(site.githubUser) : null,
    site.leetcodeUser ? getLeetCodeData(site.leetcodeUser) : null,
  ]);

  return (
    <main id="main-content">
      <NavBar />
      <Hero />
      <SectionDivider className="-mt-8" />
      <Experience />
      <SectionDivider />
      <TechStack />
      <SectionDivider />
      <CodingActivityStrip github={github} leetcode={leetcode} />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Support />
      <SectionDivider />
      <Footer />
      <StatusWidget />
    </main>
  );
}
