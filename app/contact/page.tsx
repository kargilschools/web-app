import type { Metadata } from 'next';
import ContactContent from '@/components/pages/ContactContent';
import config from '@/src/config.json';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: `Contact | ${config.school.name}`,
  description:
    'Connect with the administrative team at Kargil International School for admissions, visits, or partnerships.',
  path: '/contact',
  image: '/assets/logo.png',
});

const Contact = () => <ContactContent />;

export default Contact;
