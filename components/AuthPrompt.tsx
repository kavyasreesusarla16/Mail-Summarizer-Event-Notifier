import React from 'react';
import Button from './Button';

interface AuthPromptProps {
  onConnect: () => void;
  isLoading: boolean;
}

const AuthPrompt: React.FC<AuthPromptProps> = ({ onConnect, isLoading }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl text-center max-w-md w-full">
        <div className="mx-auto mb-6 text-blue-600 text-6xl" role="img" aria-label="Mail and Calendar Icon">✉️🗓️</div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
          Welcome to Mail & Calendar Summarizer
        </h1>
        <p className="text-gray-600 mb-8">
          To use AI features like email summarization and event extraction, please select
          a Google API key.
        </p>
        <Button onClick={onConnect} loading={isLoading} size="lg" className="w-full">
          {isLoading ? 'Connecting...' : 'Select Google API Key'}
        </Button>
        <p className="text-xs text-gray-500 mt-6">
          A paid Google Cloud project API key is required. Learn more about billing at{' '}
          <a
            href="https://ai.google.dev/gemini-api/docs/billing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            ai.google.dev/gemini-api/docs/billing
          </a>
          .
        </p>
      </div>
    </div>
  );
};

export default AuthPrompt;