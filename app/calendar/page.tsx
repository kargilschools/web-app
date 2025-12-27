import type { Metadata } from 'next';
import CalendarContent from '@/components/pages/CalendarContent';
import config from '@/src/config.json';
import { buildPageMetadata } from '@/lib/metadata';

const events = config.events || [];
const hasEvents = events.length > 0;

export const metadata: Metadata = buildPageMetadata({
  title: `School Calendar | ${config.school.name}`,
  description:
    'Academic calendar, key dates, and upcoming events to help Kargil International School families plan ahead.',
  path: '/calendar',
  image: '/assets/bg-hero.jpeg',
  robots: hasEvents ? undefined : { index: false, follow: true },
});

const CalendarPage = () => <CalendarContent events={events} />;

export default CalendarPage;
