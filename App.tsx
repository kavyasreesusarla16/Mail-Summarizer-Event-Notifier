import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Email, CalendarEvent } from './types';
import { GeminiService } from './services/geminiService';
import { GoogleApiService } from './services/googleApiService';
import AuthPrompt from './components/AuthPrompt';
import EmailCard from './components/EmailCard';
import CalendarEventCard from './components/CalendarEventCard';
import Spinner from './components/Spinner';

// CRITICAL: The `window.aistudio` interface is assumed to be provided by the environment,
// as per the coding guidelines. Redundant declaration causes conflicts when an
// 'AIStudio' type is already implicitly defined.
// The `window.aistudio` object is guaranteed to be available at runtime.

const googleApiService = new GoogleApiService();
const geminiService = new GeminiService();

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  const [emails, setEmails] = useState<Email[]>([]);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]);
  const [emailsLoading, setEmailsLoading] = useState<boolean>(false);
  const [eventsLoading, setEventsLoading] = useState<boolean>(false);
  const [summarizingEmailId, setSummarizingEmailId] = useState<string | null>(null);
  const isMounted = useRef(true); // To track if component is mounted for async operations

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  const checkApiKeyStatus = useCallback(async () => {
    setAuthLoading(true);
    try {
      if (window.aistudio && await window.aistudio.hasSelectedApiKey()) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error("Error checking API key status:", error);
      setIsAuthenticated(false); // Assume not authenticated on error
    } finally {
      if (isMounted.current) {
        setAuthLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    // Initial check on mount
    checkApiKeyStatus();
  }, [checkApiKeyStatus]);

  const handleAuthenticate = useCallback(async () => {
    setAuthLoading(true);
    try {
      if (window.aistudio) {
        await window.aistudio.openSelectKey();
        // As per guideline, assume success after triggering and proceed.
        setIsAuthenticated(true);
      } else {
        console.warn("window.aistudio not available. Cannot connect Google Account for API Key.");
        // Fallback for environments where window.aistudio is not present (e.g., local dev)
        // In a real scenario, this branch might show a different error or guide
        // For this app, we'll simulate success to allow interaction in non-aistudio env
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error("Error opening API key selection:", error);
      setIsAuthenticated(false); // If selection fails, user is not authenticated
    } finally {
      if (isMounted.current) {
        setAuthLoading(false);
      }
    }
  }, []);

  const fetchEmails = useCallback(async () => {
    if (!isAuthenticated) return; // Only fetch if authenticated
    setEmailsLoading(true);
    try {
      const fetchedEmails = await googleApiService.fetchRecentEmails();
      if (isMounted.current) {
        // Sort emails by date in descending order (newest first)
        fetchedEmails.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setEmails(fetchedEmails);
      }
    } catch (error) {
      console.error('Error fetching emails:', error);
      if (isMounted.current) {
        // Specific error handling for API key issues from the guideline.
        if (error instanceof Error && error.message.includes('Requested entity was not found.')) {
          console.log("API key invalid for Google API service (mocked), forcing re-authentication.");
          setIsAuthenticated(false); // Force re-auth
        }
      }
    } finally {
      if (isMounted.current) {
        setEmailsLoading(false);
      }
    }
  }, [isAuthenticated]); // Added isAuthenticated to deps

  const fetchCalendarEvents = useCallback(async () => {
    if (!isAuthenticated) return; // Only fetch if authenticated
    setEventsLoading(true);
    try {
      const fetchedEvents = await googleApiService.fetchUpcomingCalendarEvents();
      if (isMounted.current) {
        // Sort events by start time in ascending order (earliest first)
        fetchedEvents.sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
        setCalendarEvents(fetchedEvents);
      }
    } catch (error) {
      console.error('Error fetching calendar events:', error);
      if (isMounted.current) {
        if (error instanceof Error && error.message.includes('Requested entity was not found.')) {
          console.log("API key invalid for Google API service (mocked), forcing re-authentication.");
          setIsAuthenticated(false); // Force re-auth
        }
      }
    } finally {
      if (isMounted.current) {
        setEventsLoading(false);
      }
    }
  }, [isAuthenticated]); // Added isAuthenticated to deps


  const handleSummarizeEmail = useCallback(async (emailId: string) => {
    setSummarizingEmailId(emailId);
    const emailToSummarize = emails.find((email) => email.id === emailId);

    if (emailToSummarize) {
      try {
        const summary = await geminiService.summarizeText(emailToSummarize.fullText);
        if (isMounted.current) {
          setEmails((prevEmails) =>
            prevEmails.map((email) =>
              email.id === emailId ? { ...email, summary: summary } : email
            )
          );
        }
      } catch (error) {
        console.error(`Error summarizing email ${emailId}:`, error);
        if (isMounted.current) {
          // Check for specific API key related errors from the guideline
          const errorMessage = error instanceof Error ? error.message : String(error);
          if (errorMessage.includes('API key') || errorMessage.includes('Requested entity was not found.')) {
            console.log("Gemini API key invalid, forcing re-authentication.");
            setIsAuthenticated(false); // Force re-auth
          } else {
            setEmails((prevEmails) =>
              prevEmails.map((email) =>
                email.id === emailId ? { ...email, summary: `Error: ${errorMessage}` } : email
              )
            );
          }
        }
      } finally {
        if (isMounted.current) {
          setSummarizingEmailId(null);
        }
      }
    }
  }, [emails]);


  useEffect(() => {
    if (isAuthenticated) {
      fetchEmails();
      fetchCalendarEvents();
    } else {
      // Clear data if not authenticated to prevent showing stale info
      setEmails([]);
      setCalendarEvents([]);
    }
  }, [isAuthenticated, fetchEmails, fetchCalendarEvents]); // Dependencies trigger re-fetch on auth status change

  const isToday = (someDate: string) => {
    const today = new Date();
    const date = new Date(someDate);
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  if (!isAuthenticated) {
    return <AuthPrompt onConnect={handleAuthenticate} isLoading={authLoading} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 pb-16">
      {/* Header */}
      <header className="bg-white shadow-md p-4 sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Mail & Calendar Dashboard</h1>
          {/* Could add a 'Sign Out' button here */}
        </div>
      </header>

      <main className="container mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Recent Emails Section */}
        <section className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-6 pb-3 border-b border-gray-200">Recent Emails</h2>
          {emailsLoading ? (
            <Spinner />
          ) : emails.length > 0 ? (
            emails.map((email) => (
              <EmailCard
                key={email.id}
                email={email}
                onSummarize={handleSummarizeEmail}
                isSummarizing={summarizingEmailId === email.id}
              />
            ))
          ) : (
            <p className="text-gray-600 text-center py-8">No recent emails found.</p>
          )}
        </section>

        {/* Upcoming Events Section */}
        <section className="lg:col-span-1 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-6 pb-3 border-b border-gray-200">Upcoming Calendar Events</h2>
          {eventsLoading ? (
            <Spinner />
          ) : calendarEvents.length > 0 ? (
            calendarEvents.map((event) => (
              <CalendarEventCard key={event.id} event={event} isToday={isToday(event.start)} />
            ))
          ) : (
            <p className="text-gray-600 text-center py-8">No upcoming events found.</p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;