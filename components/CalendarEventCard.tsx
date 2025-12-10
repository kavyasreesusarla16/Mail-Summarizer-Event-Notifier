import React from 'react';
import { CalendarEvent } from '../types';

interface CalendarEventCardProps {
  event: CalendarEvent;
  isToday: boolean;
}

const CalendarEventCard: React.FC<CalendarEventCardProps> = ({ event, isToday }) => {
  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const cardClasses = `
    bg-white rounded-lg shadow-sm p-5 mb-3 border
    ${isToday ? 'border-blue-400 bg-blue-50' : 'border-gray-200'}
    hover:shadow-md transition-shadow duration-200 relative
  `;

  return (
    <div className={cardClasses}>
      {isToday && (
        <span className="absolute top-2 right-2 px-2 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full" aria-label="This event is happening today">
          Today!
        </span>
      )}
      <h3 className="text-lg font-semibold text-gray-800 mb-1 pr-10">{event.title}</h3>
      <p className="text-sm text-gray-600 mb-2 flex items-center">
        <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
        <span className="font-medium">{formatDate(event.start)}</span>
      </p>
      <p className="text-sm text-gray-600 mb-2 flex items-center">
        <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        {formatTime(event.start)} - {formatTime(event.end)}
      </p>
      {event.location && (
        <p className="text-sm text-gray-500 flex items-center mb-2">
          <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          {event.location}
        </p>
      )}
      {event.description && (
        <p className="text-sm text-gray-500 line-clamp-2">{event.description}</p>
      )}
    </div>
  );
};

export default CalendarEventCard;