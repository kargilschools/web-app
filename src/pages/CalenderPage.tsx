import React from 'react';
import { Calendar, momentLocalizer, Views } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import config from '../config.json';
import { Container, Card } from 'react-bootstrap';

const localizer = momentLocalizer(moment);

const CalendarPage: React.FC = () => {
  const events = config.events.map(event => ({
    ...event,
    start: new Date(event.start),
    end: new Date(event.end),
    title: `${event.title} - ${event.description}`
  }));

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">School Calendar</h2>
      <Card className="p-3 shadow-sm">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          views={['month', 'week', 'day', 'agenda']}
          defaultView="month"
          toolbar={true}
          popup={true}
          style={{ height: 600 }}
        />
      </Card>
    </Container>
  );
};

export default CalendarPage;