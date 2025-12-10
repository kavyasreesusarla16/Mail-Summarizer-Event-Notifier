import React from 'react';
import { Email } from '../types';
import Button from './Button';
import Spinner from './Spinner';

interface EmailCardProps {
  email: Email;
  onSummarize: (emailId: string) => void;
  isSummarizing: boolean;
}

const EmailCard: React.FC<EmailCardProps> = ({ email, onSummarize, isSummarizing }) => {
  const formattedDate = new Date(email.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="bg-white rounded-lg shadow-sm p-5 mb-4 border border-gray-200 hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-800 break-words pr-4">{email.subject}</h3>
        <span className="text-xs text-gray-500 flex-shrink-0">{formattedDate}</span>
      </div>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{email.snippet}</p>

      {email.summary ? (
        <div className="mt-4 bg-blue-50 p-4 rounded-md border border-blue-200">
          <h4 className="font-semibold text-blue-800 mb-2 text-base">Summary:</h4>
          <p className="text-blue-700 text-sm whitespace-pre-line">{email.summary}</p>
        </div>
      ) : (
        <div className="mt-4">
          <Button
            onClick={() => onSummarize(email.id)}
            disabled={isSummarizing}
            loading={isSummarizing}
            variant="outline"
            size="sm"
            className="w-full sm:w-auto"
            aria-label={`Summarize email: ${email.subject}`}
          >
            {isSummarizing ? 'Summarizing...' : 'Summarize Email'}
          </Button>
        </div>
      )}
    </div>
  );
};

export default EmailCard;