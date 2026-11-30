// Single source of truth for personal details used across the site.
// Set NEXT_PUBLIC_SITE_URL in Vercel (or .env.local) once you have a custom domain.
// On Vercel, the production URL is picked up automatically if it isn't set.
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return 'http://localhost:3000';
}

export const site = {
  name: 'Ayush Pandey',
  title: 'Ayush Pandey | Full Stack Developer',
  url: resolveSiteUrl(),
  email: 'ayushpandey0618@gmail.com',
  github: 'https://github.com/AyushPandey218',
  linkedin: 'https://linkedin.com/in/ayushpandey0618',
  instagram: 'https://instagram.com/ayush_wg218',
  leetcodeUser: 'ayushwg',
  githubUser: 'AyushPandey218',
  // Discord user ID for the live status (via Lanyard: join their Discord server to keep it working).
  discordId: '766466658638102539',
  // Support links. Buy Me a Coffee is the main button; Wise is offered as a secondary option.
  // Leave a link empty ('') to hide its buttons.
  buyMeACoffee: 'https://buymeacoffee.com/ayush_wg218' as string,
  // Wise: fixed-amount link (no Wise account needed) + custom-amount link (needs a Wise login).
  wisePayLink: 'https://wise.com/pay/r/8HmhDluf4jgP-C4' as string,
  wisePayLabel: '$5',
  wiseCustomLink: 'https://wise.com/pay/business/ayushpandey10' as string,
  // Web3Forms access key: contact-form messages are emailed to the address it was created with.
  // It's meant to be public (it can only send messages to you).
  web3formsKey: '8e5957b8-df6e-4389-986c-7b5c1c48067a' as string,
  resume: '/resume.pdf',
  resumeFileName: 'Ayush_Pandey_Resume.pdf',
  // Availability badge in the hero. Set `open: false` to hide it.
  availability: { open: true, text: 'Open to full-time, internships & freelance' },
} as const;
