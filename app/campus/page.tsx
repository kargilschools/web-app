import type { Metadata } from 'next';
import CampusContent from '@/components/pages/CampusContent';
import config from '@/src/config.json';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: `Campus | ${config.school.name}`,
  description:
    'Explore the Kargil International School campus — certified infrastructure, labs, libraries, and wellbeing spaces in Vaishali.',
  path: '/campus',
  image: '/assets/bg-hero.jpeg',
});

const Campus = () => <CampusContent />;

export default Campus;
