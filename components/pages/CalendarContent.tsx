'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';
import { Card, Container } from 'react-bootstrap';

type EventData = {
  title: string;
  start: string;
  end: string;
  description?: string;
  allDay?: boolean;
};

const CalendarWidget = dynamic(() => import('@/components/CalendarWidget'), {
  ssr: false,
  loading: () => <div className="py-4 text-center text-muted">Loading calendar...</div>,
});

const formatDateRange = (start: string, end: string) => {
  const startDate = new Date(start);
  const endDate = new Date(end || start);
  const sameDay =
    startDate.getFullYear() === endDate.getFullYear() &&
    startDate.getMonth() === endDate.getMonth() &&
    startDate.getDate() === endDate.getDate();

  const formatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return sameDay ? formatter.format(startDate) : `${formatter.format(startDate)} - ${formatter.format(endDate)}`;
};

const CalendarContent = ({ events }: { events: EventData[] }) => {
  const hasEvents = events.length > 0;

  const calendarEvents = useMemo(
    () =>
      events.map((event) => ({
        ...event,
        start: new Date(event.start),
        end: new Date(event.end),
        title: event.description ? `${event.title} - ${event.description}` : event.title,
      })),
    [events],
  );

  return (
    <Container className="my-5">
      <section className="page-hero p-4 p-md-5 mb-5">
        <div className="page-hero__eyebrow">Calendar</div>
        <h1 className="page-hero__title display-6">School Calendar</h1>
        <p className="page-hero__subtitle">
          Track important academic dates, wellbeing initiatives, and community events throughout the school
          year.
        </p>
      </section>

      <Card className="p-3 shadow-sm">
        <div className="about-badge text-uppercase mb-3">Upcoming Events</div>
        {hasEvents ? (
          <div className="mb-4">
            {events.map((event) => (
              <div key={`${event.title}-${event.start}`} className="mb-3 pb-3 border-bottom">
                <div className="fw-semibold">{event.title}</div>
                <div className="text-muted small">{formatDateRange(event.start, event.end)}</div>
                {event.description && <p className="mb-0 text-muted">{event.description}</p>}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted mb-4">
            Our team is finalising the academic calendar for this session. Please check back soon or reach
            out to the school office for the latest dates.
          </p>
        )}
        <CalendarWidget events={calendarEvents} />
      </Card>
    </Container>
  );
};

export default CalendarContent;
