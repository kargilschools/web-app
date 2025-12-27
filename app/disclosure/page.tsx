import type { Metadata } from 'next';
import DisclosureContent from '@/components/pages/DisclosureContent';
import config from '@/src/config.json';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: `Mandatory Public Disclosure | ${config.school.name}`,
  description:
    'Compliance certificates, safety documents, and governance essentials for Kargil International School.',
  path: '/disclosure',
  image: '/assets/logo.png',
});

const Disclosure = () => <DisclosureContent />;

export default Disclosure;
