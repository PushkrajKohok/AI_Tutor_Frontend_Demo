import React, { useEffect, useRef } from 'react';
import { Message } from '../types';
import MessageBubble from './MessageBubble';

interface MessageListProps {
  messages: Message[];
  currentSubject: string;
}

const MessageList: React.FC<MessageListProps> = ({ messages, currentSubject }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Filter messages for current subject
  const subjectMessages = messages.filter(message => message.subject === currentSubject);

  if (subjectMessages.length === 0) {
    return (
      <div className="h-full flex items-center justify-center p-8 bg-gray-50">
        <div className="text-center max-w-md">
          <div className="text-gray-400 mb-6">
            <div className="text-6xl">💬</div>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Start a conversation</h3>
          <p className="text-gray-600 leading-relaxed">
            Ask me anything about <span className="font-medium text-primary-600">{currentSubject}</span>! 
            I'm here to help you learn and understand complex concepts.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="py-6">
        {subjectMessages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default MessageList;
