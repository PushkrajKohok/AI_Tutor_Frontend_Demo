import React, { useState, useRef } from 'react';
import { useAppContext } from '../context/AppContext';
import SubjectSelector from '../components/SubjectSelector';
import MessageList from '../components/MessageList';

const ChatInterface: React.FC = () => {
  const { state, dispatch, generateAIResponse } = useAppContext();
  const [messageInput, setMessageInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSendMessage = async () => {
    if (!messageInput.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      text: messageInput.trim(),
      isUser: true,
      timestamp: new Date(),
      subject: state.currentSubject
    };

    // Add user message
    dispatch({ type: 'ADD_MESSAGE', payload: userMessage });
    setMessageInput('');
    setIsLoading(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = {
        id: (Date.now() + 1).toString(),
        text: generateAIResponse(messageInput.trim(), state.currentSubject),
        isUser: false,
        timestamp: new Date(),
        subject: state.currentSubject
      };

      dispatch({ type: 'ADD_MESSAGE', payload: aiResponse });
      setIsLoading(false);
    }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSubjectChange = (subject: string) => {
    dispatch({ type: 'SET_CURRENT_SUBJECT', payload: subject });
  };

  const selectedSubject = state.subjects.find(subject => subject.id === state.currentSubject);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header with subject selector */}
      <div className="bg-white border-b border-gray-200 p-4 relative z-30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-semibold text-gray-900">
              {selectedSubject?.name || 'Select Subject'}
            </h2>
            <SubjectSelector
              currentSubject={state.currentSubject}
              subjects={state.subjects}
              onSubjectChange={handleSubjectChange}
            />
          </div>
          
          <button
            onClick={() => {
              // Create a new session with current messages
              // This would be implemented in the context
            }}
            className="flex items-center px-3 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-md hover:bg-primary-100 transition-colors duration-200"
          >
            <span className="mr-2">➕</span>
            New Session
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-hidden">
        <MessageList messages={state.messages} currentSubject={state.currentSubject} />
        
        {/* Loading indicator */}
        {isLoading && (
          <div className="flex justify-start p-4">
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg px-4 py-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
              <span className="text-sm text-gray-600">AI is thinking...</span>
            </div>
          </div>
        )}
      </div>

      {/* Message input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <input
              ref={inputRef}
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={`Ask me anything about ${selectedSubject?.name || 'your subject'}...`}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              disabled={isLoading}
            />
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!messageInput.trim() || isLoading}
            className="flex items-center justify-center w-12 h-12 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200"
          >
            <span>📤</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
