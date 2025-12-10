export interface Email {
  id: string;
  subject: string;
  snippet: string;
  fullText: string;
  summary?: string;
  date: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  description?: string;
}
