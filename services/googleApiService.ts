import { Email, CalendarEvent } from '../types';

/**
 * Mocks interaction with Google's Gmail and Calendar APIs.
 * In a real application, this would involve Google OAuth2 for authentication
 * and then using the gapi.client.gmail and gapi.client.calendar libraries.
 */
export class GoogleApiService {
  /**
   * Simulates fetching recent emails.
   * In a real scenario, this would call gapi.client.gmail.users.messages.list
   * and gapi.client.gmail.users.messages.get.
   */
  public async fetchRecentEmails(): Promise<Email[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockEmails: Email[] = [
          {
            id: 'email-1',
            subject: 'Project Alpha Weekly Sync - Agenda Attached',
            snippet: 'Hi team, Please find the agenda for our weekly Project Alpha sync attached. We will be discussing milestones, blockers, and next steps.',
            fullText: `Subject: Project Alpha Weekly Sync - Agenda Attached

            Hi team,

            Hope you're all having a productive week.

            Please find the agenda for our upcoming weekly Project Alpha sync meeting, scheduled for Friday at 10:00 AM PST, attached to this email.

            Key discussion points will include:
            1.  Review of last week's action items.
            2.  Current sprint progress and milestone achievements.
            3.  Identified blockers and proposed solutions.
            4.  Planning for the next two weeks.
            5.  Any other business.

            Please come prepared to discuss your updates. If you have any additional topics you'd like to add to the agenda, kindly let me know by EOD Thursday.

            Best regards,
            Alex`,
            date: '2024-07-25T10:00:00Z',
          },
          {
            id: 'email-2',
            subject: 'Important: Changes to PTO Policy',
            snippet: 'Dear Employee, This email informs you about important updates to our Paid Time Off (PTO) policy, effective August 1, 2024.',
            fullText: `Subject: Important: Changes to PTO Policy

            Dear Employee,

            This email is to inform you about important updates to our Paid Time Off (PTO) policy, effective August 1, 2024. These changes are designed to provide more flexibility and clarity regarding your leave benefits.

            Key Changes:
            -   **Accrual Rate:** The monthly PTO accrual rate will be adjusted based on your tenure. Please refer to the updated policy document for details.
            -   **Carryover Limits:** The maximum number of unused PTO hours that can be carried over to the next year has been increased from 40 hours to 80 hours.
            -   **Request Procedure:** All PTO requests must now be submitted through the HR portal at least two weeks in advance, except in emergency situations.

            A detailed updated PTO policy document is available on the company intranet. We encourage all employees to review it thoroughly. If you have any questions, please contact HR at hr@company.com.

            Thank you,
            HR Department`,
            date: '2024-07-24T15:30:00Z',
          },
          {
            id: 'email-3',
            subject: 'Your Google Cloud bill is ready for June',
            snippet: 'Your June Google Cloud bill is now available. Click here to view details and make a payment.',
            fullText: `Subject: Your Google Cloud bill is ready for June

            Hello [User Name],

            Your Google Cloud bill for the month of June is now available.

            **Total Amount Due:** $123.45
            **Due Date:** July 28, 2024

            Please click on the link below to view your detailed bill, download invoices, and manage your payment options:
            [Link to Google Cloud Billing]

            If you have any questions regarding your bill, please visit our support page or contact Google Cloud Billing Support directly.

            Thank you for using Google Cloud.

            Sincerely,
            The Google Cloud Team`,
            date: '2024-07-23T09:00:00Z',
          },
          {
            id: 'email-4',
            subject: 'Team Lunch & Learn: Introduction to React Hooks',
            snippet: 'Join us next Tuesday for a Lunch & Learn session where we\'ll explore the basics of React Hooks and how they can improve your component logic.',
            fullText: `Subject: Team Lunch & Learn: Introduction to React Hooks

            Hi Team,

            Get ready to boost your frontend skills! We're hosting a Lunch & Learn session next **Tuesday, July 30th, from 12:00 PM - 1:00 PM** in Conference Room B.

            This session will be an "Introduction to React Hooks." We'll cover:
            *   What are Hooks and why were they introduced?
            *   \`useState\` for managing component state.
            *   \`useEffect\` for side effects.
            *   Basic rules of Hooks.
            *   A quick live coding demo!

            Pizza and drinks will be provided. Please RSVP by end of day Monday so we can get a headcount for food.

            Looking forward to seeing you there!

            Cheers,
            Dev Team`,
            date: '2024-07-22T11:45:00Z',
          },
        ];
        resolve(mockEmails);
      }, 1000); // Simulate network delay
    });
  }

  /**
   * Simulates fetching upcoming calendar events.
   * In a real scenario, this would call gapi.client.calendar.events.list.
   */
  public async fetchUpcomingCalendarEvents(): Promise<CalendarEvent[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockEvents: CalendarEvent[] = [
          {
            id: 'event-1',
            title: 'Project Alpha Sync',
            start: '2024-07-26T10:00:00-07:00',
            end: '2024-07-26T11:00:00-07:00',
            location: 'Conference Room 3',
            description: 'Weekly sync to discuss milestones and blockers for Project Alpha.',
          },
          {
            id: 'event-2',
            title: 'Team Lunch & Learn: React Hooks',
            start: '2024-07-30T12:00:00-07:00',
            end: '2024-07-30T13:00:00-07:00',
            location: 'Conference Room B',
            description: 'Introduction to React Hooks with live coding and pizza!',
          },
          {
            id: 'event-3',
            title: 'Review Marketing Campaign',
            start: '2024-08-01T14:00:00-07:00',
            end: '2024-08-01T15:00:00-07:00',
            location: 'Online Meeting (Zoom)',
            description: 'Final review of Q3 marketing campaign materials before launch.',
          },
        ];
        resolve(mockEvents);
      }, 1200); // Simulate network delay
    });
  }
}