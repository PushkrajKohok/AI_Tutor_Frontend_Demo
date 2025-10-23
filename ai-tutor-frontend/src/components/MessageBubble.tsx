import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`flex mb-6 px-4 ${message.isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-2xl ${message.isUser ? 'flex-row-reverse' : 'flex-row'} items-end`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 ${message.isUser ? 'ml-3' : 'mr-3'}`}>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${
            message.isUser 
              ? 'bg-primary-500 text-white' 
              : 'bg-gray-100 text-gray-600 border border-gray-200'
          }`}>
            <span className="text-lg">{message.isUser ? '👤' : '🤖'}</span>
          </div>
        </div>

        {/* Message content */}
        <div className={`flex flex-col ${message.isUser ? 'items-end' : 'items-start'}`}>
          <div
            className={`px-4 py-3 rounded-2xl shadow-sm ${
              message.isUser
                ? 'bg-primary-500 text-white rounded-br-md'
                : 'bg-white text-gray-900 rounded-bl-md border border-gray-200'
            }`}
          >
            <p className="text-sm leading-relaxed">{message.text}</p>
          </div>
          
          {/* Timestamp */}
          <div className={`mt-2 text-xs text-gray-400 ${message.isUser ? 'text-right' : 'text-left'}`}>
            {formatTime(message.timestamp)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
