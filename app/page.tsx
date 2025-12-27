import type { Metadata } from 'next';
import HomeContent from '@/components/pages/HomeContent';
import config from '@/src/config.json';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: `${config.school.name} | ${config.school.motto}`,
  description: config.school.description,
  path: '/',
  image: '/assets/bg-hero.jpeg',
});

const Home = () => <HomeContent />;

export default Home;
