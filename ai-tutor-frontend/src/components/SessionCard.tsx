import React from 'react';
import { Session } from '../types';

interface SessionCardProps {
  session: Session;
  onSelect: (session: Session) => void;
  onDelete: (sessionId: string) => void;
}

const SessionCard: React.FC<SessionCardProps> = ({ session, onSelect, onDelete }) => {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getDurationText = (duration: number) => {
    if (duration < 60) {
      return `${duration} minutes`;
    }
    const hours = Math.floor(duration / 60);
    const minutes = duration % 60;
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{session.title}</h3>
          
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs font-medium mr-2">
              {session.subject}
            </span>
          </div>

          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
            <div className="flex items-center">
              <span className="mr-1">🕒</span>
              {formatDate(session.createdAt)}
            </div>
            <div className="flex items-center">
              <span className="mr-1">💬</span>
              {session.messages.length} messages
            </div>
            {session.duration > 0 && (
              <div className="flex items-center">
                <span>Duration: {getDurationText(session.duration)}</span>
              </div>
            )}
          </div>

          {/* Preview of last message */}
          {session.messages.length > 0 && (
            <p className="text-sm text-gray-600 line-clamp-2">
              {session.messages[session.messages.length - 1].text}
            </p>
          )}
        </div>

        <div className="flex flex-col space-y-2 ml-4">
          <button
            onClick={() => onSelect(session)}
            className="flex items-center px-3 py-1 text-sm text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-md transition-colors duration-200"
          >
            <span className="mr-1">👁️</span>
            View
          </button>
          <button
            onClick={() => onDelete(session.id)}
            className="flex items-center px-3 py-1 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors duration-200"
          >
            <span className="mr-1">🗑️</span>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default SessionCard;
