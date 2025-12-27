import type { Metadata } from 'next';
import AboutContent from '@/components/pages/AboutContent';
import config from '@/src/config.json';
import { buildPageMetadata } from '@/lib/metadata';

const { description } = config.school;

const firstPeriodIndex = description.indexOf('.');
const heroBlurb = firstPeriodIndex >= 0 ? description.slice(0, firstPeriodIndex + 1) : description;

export const metadata: Metadata = buildPageMetadata({
  title: `About | ${config.school.name}`,
  description: `${config.school.name} — ${heroBlurb}`,
  path: '/about',
  image: '/assets/bg-hero.jpeg',
});

const About = () => <AboutContent />;

export default About;
