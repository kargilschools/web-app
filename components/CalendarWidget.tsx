'use client';

import { Calendar, momentLocalizer, Views } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';

type CalendarEvent = {
  title: string;
  start: Date;
  end: Date;
  allDay?: boolean;
};

const localizer = momentLocalizer(moment);

const CalendarWidget = ({ events }: { events: CalendarEvent[] }) => (
  <Calendar
    localizer={localizer}
    events={events}
    startAccessor="start"
    endAccessor="end"
    views={[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA]}
    defaultView={Views.MONTH}
    toolbar
    popup
    style={{ height: 600 }}
  />
);

export default CalendarWidget;
