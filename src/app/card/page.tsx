import type { Metadata } from 'next';
import CardView from './CardView';

export const metadata: Metadata = {
  title: 'Contact card',
  description: 'Ayush Pandey: full-stack developer. Save my contact, or find me on LinkedIn, GitHub and Instagram.',
  alternates: { canonical: '/card' },
};

export default function CardPage() {
  return <CardView />;
}
