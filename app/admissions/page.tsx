import type { Metadata } from 'next';
import AdmissionsContent from '@/components/pages/AdmissionsContent';
import config from '@/src/config.json';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: `Admissions | ${config.school.name}`,
  description:
    'Admissions guidance, application form, and key milestones to join the Kargil International School family.',
  path: '/admissions',
  image: '/assets/bg-hero.jpeg',
});

const Admissions = () => <AdmissionsContent />;

export default Admissions;
